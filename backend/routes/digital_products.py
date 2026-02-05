# Digital Products API Routes
from fastapi import APIRouter, HTTPException, Depends, UploadFile, File, Form, Query, Request
from fastapi.responses import StreamingResponse, Response
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime, timezone
from typing import List, Optional
import logging

from models.digital_products import (
    DigitalProduct, DigitalProductCreate, DigitalProductUpdate,
    DigitalAsset, DigitalAssetResponse, AssetStatus, FulfillmentType,
    SignedUrlResponse, DownloadStatus
)
from services.storage import get_storage_service
from services.fulfillment import get_fulfillment_service
from services.jobs import get_job_queue
from utils.auth import get_current_user, generate_slug

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/digital-products", tags=["Digital Products"])

db: AsyncIOMotorDatabase = None

def init_db(database: AsyncIOMotorDatabase):
    global db
    db = database

# ================== ROLE CHECKS ==================

def require_asset_upload_permission(current_user: dict):
    """Check if user can upload assets (merchant_owner or staff only)."""
    role = current_user.get("role", "")
    if role not in ["admin", "merchant_owner", "staff"]:
        raise HTTPException(
            status_code=403,
            detail="Only merchant owners and staff can upload assets"
        )
    return current_user

# ================== PUBLIC ENDPOINTS (No Auth Required) ==================

@router.get("/public/products", response_model=List[DigitalProduct])
async def list_public_products(
    category: Optional[str] = None,
    search: Optional[str] = None,
    limit: int = Query(50, le=100),
    skip: int = 0
):
    """Public endpoint to list active digital products (no authentication required)."""
    query = {
        "tenant_id": "default",  # Public products are in default tenant
        "is_active": True
    }
    
    if category:
        query["category"] = category
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"description": {"$regex": search, "$options": "i"}}
        ]
    
    products = await db.digital_products.find(query, {"_id": 0}).sort(
        "created_at", -1
    ).skip(skip).limit(limit).to_list(limit)
    
    # Convert datetime strings
    for product in products:
        for field in ["created_at", "updated_at"]:
            if product.get(field) and isinstance(product[field], str):
                product[field] = datetime.fromisoformat(product[field])
    
    return products

@router.get("/public/products/{product_slug}")
async def get_public_product(product_slug: str):
    """Public endpoint to get a single product by slug or ID."""
    query = {
        "tenant_id": "default",
        "is_active": True,
        "$or": [
            {"slug": product_slug},
            {"id": product_slug}
        ]
    }
    
    product = await db.digital_products.find_one(query, {"_id": 0})
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    for field in ["created_at", "updated_at"]:
        if product.get(field) and isinstance(product[field], str):
            product[field] = datetime.fromisoformat(product[field])
    
    return product

# ================== PRODUCTS ==================

@router.get("/products", response_model=List[DigitalProduct])
async def list_digital_products(
    fulfillment_type: Optional[str] = Query(None, description="Filter by fulfillment type"),
    category: Optional[str] = None,
    is_active: Optional[bool] = None,
    search: Optional[str] = None,
    limit: int = Query(20, le=100),
    skip: int = 0,
    current_user: dict = Depends(get_current_user)
):
    """List digital products with filtering and pagination."""
    tenant_id = current_user.get("tenant_id", "default")
    
    query = {"tenant_id": tenant_id}
    
    if fulfillment_type:
        query["fulfillment_type"] = fulfillment_type
    if category:
        query["category"] = category
    if is_active is not None:
        query["is_active"] = is_active
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"description": {"$regex": search, "$options": "i"}}
        ]
    
    products = await db.digital_products.find(query, {"_id": 0}).sort(
        "created_at", -1
    ).skip(skip).limit(limit).to_list(limit)
    
    # Convert datetime strings
    for product in products:
        for field in ["created_at", "updated_at"]:
            if product.get(field) and isinstance(product[field], str):
                product[field] = datetime.fromisoformat(product[field])
    
    return products

@router.get("/products/count")
async def count_digital_products(
    fulfillment_type: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    """Get count of digital products."""
    tenant_id = current_user.get("tenant_id", "default")
    
    query = {"tenant_id": tenant_id}
    if fulfillment_type:
        query["fulfillment_type"] = fulfillment_type
    
    count = await db.digital_products.count_documents(query)
    return {"count": count}

@router.get("/products/{product_id}", response_model=DigitalProduct)
async def get_digital_product(
    product_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get a single digital product by ID."""
    tenant_id = current_user.get("tenant_id", "default")
    
    product = await db.digital_products.find_one(
        {"id": product_id, "tenant_id": tenant_id},
        {"_id": 0}
    )
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    for field in ["created_at", "updated_at"]:
        if product.get(field) and isinstance(product[field], str):
            product[field] = datetime.fromisoformat(product[field])
    
    return product

@router.post("/products", response_model=DigitalProduct)
async def create_digital_product(
    product_data: DigitalProductCreate,
    current_user: dict = Depends(get_current_user)
):
    """Create a new digital product."""
    tenant_id = current_user.get("tenant_id", "default")
    
    # Auto-generate slug if not provided
    if not product_data.slug:
        product_data.slug = generate_slug(product_data.name)
    
    # Check for duplicate slug
    existing = await db.digital_products.find_one(
        {"slug": product_data.slug, "tenant_id": tenant_id},
        {"_id": 0}
    )
    if existing:
        product_data.slug = f"{product_data.slug}-{datetime.now().strftime('%Y%m%d%H%M%S')}"
    
    product = DigitalProduct(
        **product_data.model_dump(),
        tenant_id=tenant_id,
        created_by=current_user["id"]
    )
    
    product_dict = product.model_dump()
    product_dict["created_at"] = product_dict["created_at"].isoformat()
    product_dict["updated_at"] = product_dict["updated_at"].isoformat()
    
    await db.digital_products.insert_one(product_dict)
    
    logger.info(f"Created digital product: {product.id}")
    return product

@router.put("/products/{product_id}", response_model=DigitalProduct)
async def update_digital_product(
    product_id: str,
    product_data: DigitalProductUpdate,
    current_user: dict = Depends(get_current_user)
):
    """Update a digital product."""
    tenant_id = current_user.get("tenant_id", "default")
    
    existing = await db.digital_products.find_one(
        {"id": product_id, "tenant_id": tenant_id},
        {"_id": 0}
    )
    if not existing:
        raise HTTPException(status_code=404, detail="Product not found")
    
    update_dict = {k: v for k, v in product_data.model_dump().items() if v is not None}
    update_dict["updated_at"] = datetime.now(timezone.utc).isoformat()
    
    await db.digital_products.update_one(
        {"id": product_id, "tenant_id": tenant_id},
        {"$set": update_dict}
    )
    
    updated = await db.digital_products.find_one(
        {"id": product_id, "tenant_id": tenant_id},
        {"_id": 0}
    )
    
    for field in ["created_at", "updated_at"]:
        if updated.get(field) and isinstance(updated[field], str):
            updated[field] = datetime.fromisoformat(updated[field])
    
    return updated

@router.delete("/products/{product_id}")
async def delete_digital_product(
    product_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete a digital product (soft delete - sets is_active=False)."""
    tenant_id = current_user.get("tenant_id", "default")
    
    result = await db.digital_products.update_one(
        {"id": product_id, "tenant_id": tenant_id},
        {"$set": {"is_active": False, "updated_at": datetime.now(timezone.utc).isoformat()}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    
    return {"message": "Product deactivated"}

# ================== ASSETS ==================

@router.get("/products/{product_id}/assets", response_model=List[DigitalAssetResponse])
async def list_product_assets(
    product_id: str,
    include_inactive: bool = False,
    current_user: dict = Depends(get_current_user)
):
    """List all assets for a product."""
    tenant_id = current_user.get("tenant_id", "default")
    
    query = {"product_id": product_id, "tenant_id": tenant_id}
    if not include_inactive:
        query["status"] = {"$ne": AssetStatus.DELETED.value}
    
    assets = await db.digital_assets.find(query, {"_id": 0}).sort(
        [("version", -1), ("uploaded_at", -1)]
    ).to_list(100)
    
    result = []
    for asset in assets:
        if asset.get("uploaded_at") and isinstance(asset["uploaded_at"], str):
            asset["uploaded_at"] = datetime.fromisoformat(asset["uploaded_at"])
        
        # Get download count
        download_count = await db.download_logs.count_documents({
            "asset_id": asset["id"],
            "status": DownloadStatus.SUCCESS.value
        })
        
        result.append(DigitalAssetResponse(
            id=asset["id"],
            product_id=asset["product_id"],
            variant_id=asset.get("variant_id"),
            file_name=asset["file_name"],
            original_name=asset["original_name"],
            mime_type=asset["mime_type"],
            size=asset["size"],
            version=asset["version"],
            version_label=asset.get("version_label", f"v{asset['version']}"),
            version_notes=asset.get("version_notes", ""),
            is_active=asset.get("is_active", True),
            status=asset.get("status", AssetStatus.ACTIVE.value),
            uploaded_at=asset["uploaded_at"],
            download_count=download_count
        ))
    
    return result

@router.post("/products/{product_id}/assets")
async def upload_asset(
    product_id: str,
    file: UploadFile = File(...),
    version_label: str = Form(""),
    version_notes: str = Form(""),
    variant_id: Optional[str] = Form(None),
    current_user: dict = Depends(get_current_user)
):
    """Upload a new asset for a product."""
    # Check permission
    require_asset_upload_permission(current_user)
    
    tenant_id = current_user.get("tenant_id", "default")
    
    # Verify product exists
    product = await db.digital_products.find_one(
        {"id": product_id, "tenant_id": tenant_id},
        {"_id": 0}
    )
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Get next version number
    last_asset = await db.digital_assets.find_one(
        {"product_id": product_id, "tenant_id": tenant_id},
        {"_id": 0},
        sort=[("version", -1)]
    )
    next_version = (last_asset.get("version", 0) if last_asset else 0) + 1
    
    # Read file
    file_data = await file.read()
    
    # Upload to storage
    storage = get_storage_service(tenant_id)
    upload_result = await storage.upload_file(
        file_data=file_data,
        product_id=product_id,
        original_filename=file.filename,
        version=next_version
    )
    
    # Create asset record
    asset = DigitalAsset(
        tenant_id=tenant_id,
        product_id=product_id,
        variant_id=variant_id,
        file_name=upload_result["file_name"],
        original_name=file.filename,
        mime_type=file.content_type or "application/octet-stream",
        size=upload_result["size"],
        checksum=upload_result["checksum"],
        storage_key=upload_result["storage_key"],
        version=next_version,
        version_label=version_label or f"v{next_version}",
        version_notes=version_notes,
        uploaded_by=current_user["id"],
        status=AssetStatus.PROCESSING
    )
    
    asset_dict = asset.model_dump()
    asset_dict["uploaded_at"] = asset_dict["uploaded_at"].isoformat()
    if asset_dict.get("processed_at"):
        asset_dict["processed_at"] = asset_dict["processed_at"].isoformat()
    
    await db.digital_assets.insert_one(asset_dict)
    
    # Update product asset count
    await db.digital_products.update_one(
        {"id": product_id},
        {
            "$inc": {"asset_count": 1},
            "$set": {"updated_at": datetime.now(timezone.utc).isoformat()}
        }
    )
    
    # Queue processing job
    job_queue = get_job_queue(db)
    await job_queue.enqueue(
        "asset_processing",
        {
            "asset_id": asset.id,
            "storage_key": asset.storage_key,
            "product_id": product_id
        },
        tenant_id
    )
    
    logger.info(f"Uploaded asset: {asset.id} for product {product_id}")
    
    return {
        "id": asset.id,
        "file_name": asset.file_name,
        "original_name": asset.original_name,
        "size": asset.size,
        "version": asset.version,
        "version_label": asset.version_label,
        "status": asset.status.value
    }

@router.put("/assets/{asset_id}/activate")
async def set_active_version(
    asset_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Set an asset version as the active version."""
    require_asset_upload_permission(current_user)
    tenant_id = current_user.get("tenant_id", "default")
    
    asset = await db.digital_assets.find_one(
        {"id": asset_id, "tenant_id": tenant_id},
        {"_id": 0}
    )
    if not asset:
        raise HTTPException(status_code=404, detail="Asset not found")
    
    # Deactivate all other versions for this product
    await db.digital_assets.update_many(
        {"product_id": asset["product_id"], "tenant_id": tenant_id, "id": {"$ne": asset_id}},
        {"$set": {"is_active": False}}
    )
    
    # Activate this version
    await db.digital_assets.update_one(
        {"id": asset_id},
        {"$set": {"is_active": True, "status": AssetStatus.ACTIVE.value}}
    )
    
    return {"message": "Asset set as active version"}

@router.delete("/assets/{asset_id}")
async def delete_asset(
    asset_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Soft delete an asset."""
    require_asset_upload_permission(current_user)
    tenant_id = current_user.get("tenant_id", "default")
    
    asset = await db.digital_assets.find_one(
        {"id": asset_id, "tenant_id": tenant_id},
        {"_id": 0}
    )
    if not asset:
        raise HTTPException(status_code=404, detail="Asset not found")
    
    await db.digital_assets.update_one(
        {"id": asset_id},
        {"$set": {"status": AssetStatus.DELETED.value, "is_active": False}}
    )
    
    # Update product asset count
    await db.digital_products.update_one(
        {"id": asset["product_id"]},
        {"$inc": {"asset_count": -1}}
    )
    
    return {"message": "Asset deleted"}

# ================== DOWNLOAD ==================

@router.get("/assets/{asset_id}/download-url", response_model=SignedUrlResponse)
async def get_download_url(
    asset_id: str,
    entitlement_id: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    """Generate a signed download URL for an asset (admin access)."""
    tenant_id = current_user.get("tenant_id", "default")
    
    fulfillment = get_fulfillment_service(db, tenant_id)
    result = await fulfillment.generate_download_url(
        asset_id=asset_id,
        entitlement_id=entitlement_id,
        expires_in_seconds=3600
    )
    
    if "error" in result:
        raise HTTPException(status_code=403, detail=result["error"])
    
    return SignedUrlResponse(**result)

@router.get("/download/{storage_key:path}")
async def download_file(
    storage_key: str,
    expires: int,
    sig: str,
    tenant: str,
    request: Request
):
    """Handle signed URL download (public endpoint)."""
    storage = get_storage_service(tenant)
    
    # Verify signature
    if not storage.verify_signature(storage_key, expires, sig, tenant):
        raise HTTPException(status_code=403, detail="Invalid or expired download link")
    
    # Get file
    file_data = await storage.get_file(storage_key)
    if not file_data:
        raise HTTPException(status_code=404, detail="File not found")
    
    # Get asset info for logging
    asset = await db.digital_assets.find_one(
        {"storage_key": storage_key, "tenant_id": tenant},
        {"_id": 0}
    )
    
    if asset:
        # Log download
        fulfillment = get_fulfillment_service(db, tenant)
        await fulfillment.log_download(
            asset_id=asset["id"],
            product_id=asset["product_id"],
            status=DownloadStatus.SUCCESS,
            ip_address=request.client.host if request.client else "",
            user_agent=request.headers.get("user-agent", ""),
            asset_version=asset.get("version", 1),
            file_size=asset.get("size", 0)
        )
    
    # Return file
    filename = asset["original_name"] if asset else storage_key.split("/")[-1]
    return Response(
        content=file_data,
        media_type=asset.get("mime_type", "application/octet-stream") if asset else "application/octet-stream",
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"'
        }
    )

# ================== DOWNLOAD LOGS ==================

@router.get("/products/{product_id}/downloads")
async def get_product_downloads(
    product_id: str,
    limit: int = Query(50, le=200),
    skip: int = 0,
    current_user: dict = Depends(get_current_user)
):
    """Get download logs for a product."""
    tenant_id = current_user.get("tenant_id", "default")
    
    fulfillment = get_fulfillment_service(db, tenant_id)
    logs = await fulfillment.get_download_logs(
        product_id=product_id,
        limit=limit,
        skip=skip
    )
    
    return {
        "logs": logs,
        "count": len(logs)
    }

# ================== ENTITLEMENTS (Admin) ==================

@router.get("/entitlements")
async def list_entitlements(
    product_id: Optional[str] = None,
    customer_email: Optional[str] = None,
    status: Optional[str] = None,
    limit: int = Query(50, le=200),
    skip: int = 0,
    current_user: dict = Depends(get_current_user)
):
    """List entitlements with filters."""
    tenant_id = current_user.get("tenant_id", "default")
    
    query = {"tenant_id": tenant_id}
    if product_id:
        query["product_id"] = product_id
    if customer_email:
        query["customer_email"] = customer_email
    if status:
        query["status"] = status
    
    entitlements = await db.entitlements.find(query, {"_id": 0}).sort(
        "granted_at", -1
    ).skip(skip).limit(limit).to_list(limit)
    
    total = await db.entitlements.count_documents(query)
    
    return {
        "entitlements": entitlements,
        "total": total,
        "limit": limit,
        "skip": skip
    }

@router.post("/entitlements/{entitlement_id}/revoke")
async def revoke_entitlement(
    entitlement_id: str,
    reason: str = "Manual revocation",
    current_user: dict = Depends(get_current_user)
):
    """Revoke an entitlement."""
    tenant_id = current_user.get("tenant_id", "default")
    
    fulfillment = get_fulfillment_service(db, tenant_id)
    success = await fulfillment.revoke_entitlement(entitlement_id, reason)
    
    if not success:
        raise HTTPException(status_code=404, detail="Entitlement not found")
    
    return {"message": "Entitlement revoked"}

# ================== JOBS ==================

@router.get("/jobs")
async def list_jobs(
    status: Optional[str] = None,
    job_type: Optional[str] = None,
    limit: int = Query(50, le=200),
    skip: int = 0,
    current_user: dict = Depends(get_current_user)
):
    """List jobs (admin only)."""
    tenant_id = current_user.get("tenant_id", "default")
    
    query = {"tenant_id": tenant_id}
    if status:
        query["status"] = status
    if job_type:
        query["job_type"] = job_type
    
    jobs = await db.jobs.find(query, {"_id": 0}).sort(
        "created_at", -1
    ).skip(skip).limit(limit).to_list(limit)
    
    return {"jobs": jobs}

@router.post("/jobs/{job_id}/retry")
async def retry_job(
    job_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Retry a failed job."""
    tenant_id = current_user.get("tenant_id", "default")
    
    result = await db.jobs.update_one(
        {"id": job_id, "tenant_id": tenant_id, "status": "failed"},
        {"$set": {"status": "pending", "attempts": 0, "error_message": None}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Job not found or not in failed state")
    
    return {"message": "Job queued for retry"}
