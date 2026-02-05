# Fulfillment Service - Entitlements, Delivery, Access Control
import logging
from datetime import datetime, timezone, timedelta
from typing import Optional, List
from motor.motor_asyncio import AsyncIOMotorDatabase

from models.digital_products import (
    Entitlement, EntitlementCreate, EntitlementStatus,
    DeliveryRecord, DownloadLog, DownloadStatus,
    DigitalAsset, AssetStatus
)
from services.storage import get_storage_service
from services.jobs import get_job_queue

logger = logging.getLogger(__name__)


class FulfillmentService:
    """
    Handles digital product fulfillment:
    - Entitlement creation and management
    - Download access control
    - Signed URL generation
    - Download logging
    """
    
    def __init__(self, db: AsyncIOMotorDatabase, tenant_id: str = "default"):
        self.db = db
        self.tenant_id = tenant_id
        self.storage = get_storage_service(tenant_id)
    
    # ================== ENTITLEMENTS ==================
    
    async def create_entitlement(
        self,
        order_id: str,
        product_id: str,
        customer_email: str,
        customer_id: Optional[str] = None,
        expires_in_days: Optional[int] = None
    ) -> Entitlement:
        """Create an entitlement for a customer to access a digital product."""
        entitlement = Entitlement(
            order_id=order_id,
            product_id=product_id,
            customer_email=customer_email,
            customer_id=customer_id,
            tenant_id=self.tenant_id
        )
        
        if expires_in_days:
            entitlement.expires_at = datetime.now(timezone.utc) + timedelta(days=expires_in_days)
        
        ent_dict = entitlement.model_dump()
        for field in ["granted_at", "expires_at", "revoked_at", "last_download_at"]:
            if ent_dict.get(field):
                ent_dict[field] = ent_dict[field].isoformat()
        
        await self.db.entitlements.insert_one(ent_dict)
        logger.info(f"Created entitlement: {entitlement.id} for order {order_id}")
        
        return entitlement
    
    async def get_entitlement(self, entitlement_id: str) -> Optional[dict]:
        """Get entitlement by ID."""
        return await self.db.entitlements.find_one(
            {"id": entitlement_id, "tenant_id": self.tenant_id},
            {"_id": 0}
        )
    
    async def get_entitlements_by_order(self, order_id: str) -> List[dict]:
        """Get all entitlements for an order."""
        return await self.db.entitlements.find(
            {"order_id": order_id, "tenant_id": self.tenant_id},
            {"_id": 0}
        ).to_list(100)
    
    async def get_entitlements_by_customer(self, customer_email: str) -> List[dict]:
        """Get all entitlements for a customer."""
        return await self.db.entitlements.find(
            {"customer_email": customer_email, "tenant_id": self.tenant_id},
            {"_id": 0}
        ).to_list(1000)
    
    async def revoke_entitlement(
        self,
        entitlement_id: str,
        reason: str = "Refund processed"
    ) -> bool:
        """Revoke an entitlement (e.g., after refund)."""
        result = await self.db.entitlements.update_one(
            {"id": entitlement_id, "tenant_id": self.tenant_id},
            {
                "$set": {
                    "status": EntitlementStatus.REVOKED.value,
                    "revoked_at": datetime.now(timezone.utc).isoformat(),
                    "revoke_reason": reason
                }
            }
        )
        
        if result.modified_count > 0:
            logger.info(f"Revoked entitlement: {entitlement_id} - {reason}")
            return True
        return False
    
    # ================== ACCESS CONTROL ==================
    
    async def check_access(
        self,
        product_id: str,
        customer_email: str,
        order_id: Optional[str] = None
    ) -> dict:
        """
        Check if a customer has access to a digital product.
        Returns access status and reason.
        """
        query = {
            "product_id": product_id,
            "customer_email": customer_email,
            "tenant_id": self.tenant_id
        }
        if order_id:
            query["order_id"] = order_id
        
        entitlement = await self.db.entitlements.find_one(query, {"_id": 0})
        
        if not entitlement:
            return {
                "has_access": False,
                "reason": "No entitlement found"
            }
        
        # Check status
        if entitlement.get("status") == EntitlementStatus.REVOKED.value:
            return {
                "has_access": False,
                "reason": "Entitlement revoked",
                "revoke_reason": entitlement.get("revoke_reason")
            }
        
        # Check expiration
        expires_at = entitlement.get("expires_at")
        if expires_at:
            if isinstance(expires_at, str):
                expires_at = datetime.fromisoformat(expires_at)
            if datetime.now(timezone.utc) > expires_at:
                return {
                    "has_access": False,
                    "reason": "Entitlement expired"
                }
        
        return {
            "has_access": True,
            "entitlement_id": entitlement["id"],
            "order_id": entitlement["order_id"]
        }
    
    # ================== SIGNED URL GENERATION ==================
    
    async def generate_download_url(
        self,
        asset_id: str,
        entitlement_id: Optional[str] = None,
        customer_email: Optional[str] = None,
        expires_in_seconds: int = 3600
    ) -> dict:
        """
        Generate a signed download URL for an asset.
        Validates access if entitlement provided.
        """
        # Get asset
        asset = await self.db.digital_assets.find_one(
            {"id": asset_id, "tenant_id": self.tenant_id, "status": AssetStatus.ACTIVE.value},
            {"_id": 0}
        )
        
        if not asset:
            return {"error": "Asset not found or inactive"}
        
        # Validate access if entitlement provided
        if entitlement_id:
            entitlement = await self.get_entitlement(entitlement_id)
            if not entitlement:
                return {"error": "Invalid entitlement"}
            
            if entitlement.get("product_id") != asset.get("product_id"):
                return {"error": "Entitlement does not match product"}
            
            access = await self.check_access(
                asset["product_id"],
                entitlement["customer_email"]
            )
            if not access["has_access"]:
                return {"error": access["reason"]}
        
        # Generate signed URL
        signed = self.storage.generate_signed_url(
            asset["storage_key"],
            asset["original_name"],
            expires_in_seconds
        )
        
        return {
            "url": signed["url"],
            "expires_at": signed["expires_at"],
            "asset_id": asset_id,
            "file_name": asset["original_name"],
            "size": asset["size"]
        }
    
    # ================== DOWNLOAD LOGGING ==================
    
    async def log_download(
        self,
        asset_id: str,
        product_id: str,
        status: DownloadStatus,
        entitlement_id: Optional[str] = None,
        order_id: Optional[str] = None,
        customer_email: Optional[str] = None,
        ip_address: str = "",
        user_agent: str = "",
        error_message: Optional[str] = None,
        asset_version: int = 1,
        file_size: int = 0
    ) -> str:
        """Log a download attempt."""
        log = DownloadLog(
            tenant_id=self.tenant_id,
            asset_id=asset_id,
            product_id=product_id,
            entitlement_id=entitlement_id,
            order_id=order_id,
            customer_email=customer_email,
            ip_address=ip_address,
            user_agent=user_agent,
            status=status,
            error_message=error_message,
            asset_version=asset_version,
            file_size=file_size
        )
        
        if status == DownloadStatus.SUCCESS:
            log.completed_at = datetime.now(timezone.utc)
        
        log_dict = log.model_dump()
        for field in ["requested_at", "completed_at"]:
            if log_dict.get(field):
                log_dict[field] = log_dict[field].isoformat()
        
        await self.db.download_logs.insert_one(log_dict)
        
        # Update entitlement download count
        if entitlement_id and status == DownloadStatus.SUCCESS:
            await self.db.entitlements.update_one(
                {"id": entitlement_id},
                {
                    "$inc": {"download_count": 1},
                    "$set": {"last_download_at": datetime.now(timezone.utc).isoformat()}
                }
            )
        
        # Update asset download count
        if status == DownloadStatus.SUCCESS:
            await self.db.digital_assets.update_one(
                {"id": asset_id},
                {"$inc": {"download_count": 1}}
            )
        
        return log.id
    
    async def get_download_logs(
        self,
        product_id: Optional[str] = None,
        asset_id: Optional[str] = None,
        limit: int = 100,
        skip: int = 0
    ) -> List[dict]:
        """Get download logs with optional filters."""
        query = {"tenant_id": self.tenant_id}
        if product_id:
            query["product_id"] = product_id
        if asset_id:
            query["asset_id"] = asset_id
        
        return await self.db.download_logs.find(query, {"_id": 0}).sort(
            "requested_at", -1
        ).skip(skip).limit(limit).to_list(limit)
    
    # ================== DELIVERY RECORDS ==================
    
    async def create_delivery_record(
        self,
        order_id: str,
        product_id: str,
        entitlement_id: str,
        customer_email: str,
        delivery_method: str = "email",
        access_expires_in_days: int = 365
    ) -> DeliveryRecord:
        """Create a delivery record for order fulfillment."""
        record = DeliveryRecord(
            tenant_id=self.tenant_id,
            order_id=order_id,
            product_id=product_id,
            entitlement_id=entitlement_id,
            customer_email=customer_email,
            delivery_method=delivery_method,
            access_expires_at=datetime.now(timezone.utc) + timedelta(days=access_expires_in_days)
        )
        
        record_dict = record.model_dump()
        for field in ["delivered_at", "email_sent_at", "access_expires_at"]:
            if record_dict.get(field):
                record_dict[field] = record_dict[field].isoformat()
        
        await self.db.delivery_records.insert_one(record_dict)
        logger.info(f"Created delivery record: {record.id}")
        
        return record
    
    async def get_delivery_by_token(self, access_token: str) -> Optional[dict]:
        """Get delivery record by access token."""
        return await self.db.delivery_records.find_one(
            {"access_token": access_token, "tenant_id": self.tenant_id},
            {"_id": 0}
        )
    
    # ================== ORDER FULFILLMENT (Webhook Handler) ==================
    
    async def fulfill_order(
        self,
        order_id: str,
        customer_email: str,
        customer_id: Optional[str] = None,
        line_items: List[dict] = None
    ) -> dict:
        """
        Fulfill a paid order - create entitlements and delivery records.
        Called from Stripe webhook handler.
        """
        if not line_items:
            line_items = []
        
        entitlements_created = []
        delivery_records = []
        
        for item in line_items:
            product_id = item.get("product_id")
            if not product_id:
                continue
            
            # Check if product is a digital download
            product = await self.db.digital_products.find_one(
                {"id": product_id, "tenant_id": self.tenant_id},
                {"_id": 0}
            )
            
            if not product or product.get("fulfillment_type") != "digital_download":
                continue
            
            # Create entitlement
            entitlement = await self.create_entitlement(
                order_id=order_id,
                product_id=product_id,
                customer_email=customer_email,
                customer_id=customer_id
            )
            entitlements_created.append(entitlement.id)
            
            # Create delivery record
            delivery = await self.create_delivery_record(
                order_id=order_id,
                product_id=product_id,
                entitlement_id=entitlement.id,
                customer_email=customer_email
            )
            delivery_records.append(delivery.id)
            
            # Queue email delivery job
            job_queue = get_job_queue(self.db)
            await job_queue.enqueue(
                "email_delivery",
                {
                    "customer_email": customer_email,
                    "product_name": product.get("name"),
                    "access_token": delivery.access_token
                },
                self.tenant_id
            )
        
        logger.info(f"Fulfilled order {order_id}: {len(entitlements_created)} entitlements")
        
        return {
            "order_id": order_id,
            "entitlements_created": entitlements_created,
            "delivery_records": delivery_records
        }


def get_fulfillment_service(db: AsyncIOMotorDatabase, tenant_id: str = "default") -> FulfillmentService:
    """Get fulfillment service instance."""
    return FulfillmentService(db, tenant_id)
