# Digital Products Models - Assets, Entitlements, Delivery
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Literal
from datetime import datetime, timezone
from enum import Enum
import uuid
import hashlib

def generate_uuid():
    return str(uuid.uuid4())

def utc_now():
    return datetime.now(timezone.utc)

# ================== ENUMS ==================
class FulfillmentType(str, Enum):
    DIGITAL_DOWNLOAD = "digital_download"
    GATED_CONTENT = "gated_content"
    PHYSICAL_SHIP = "physical_ship"

class AssetStatus(str, Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    DELETED = "deleted"
    PROCESSING = "processing"

class EntitlementStatus(str, Enum):
    ACTIVE = "active"
    REVOKED = "revoked"
    EXPIRED = "expired"

class DownloadStatus(str, Enum):
    SUCCESS = "success"
    FAILED = "failed"
    EXPIRED = "expired"

# ================== DIGITAL PRODUCT ==================
class DigitalProductBase(BaseModel):
    name: str
    slug: str
    description: str = ""
    short_description: str = ""
    fulfillment_type: FulfillmentType = FulfillmentType.DIGITAL_DOWNLOAD
    price: float = 0.0
    compare_price: Optional[float] = None
    currency: str = "USD"
    category: str = "general"
    tags: List[str] = []
    is_active: bool = True
    # SEO
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    # Display
    featured_image: Optional[str] = None
    gallery_images: List[str] = []

class DigitalProductCreate(DigitalProductBase):
    pass

class DigitalProductUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    description: Optional[str] = None
    short_description: Optional[str] = None
    fulfillment_type: Optional[FulfillmentType] = None
    price: Optional[float] = None
    compare_price: Optional[float] = None
    currency: Optional[str] = None
    category: Optional[str] = None
    tags: Optional[List[str]] = None
    is_active: Optional[bool] = None
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    featured_image: Optional[str] = None
    gallery_images: Optional[List[str]] = None

class DigitalProduct(DigitalProductBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    tenant_id: str = "default"  # For multi-tenancy
    created_by: str = ""
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)
    # Computed fields
    asset_count: int = 0
    total_downloads: int = 0

# ================== DIGITAL ASSET (File) ==================
class DigitalAssetBase(BaseModel):
    file_name: str
    original_name: str
    mime_type: str
    size: int  # bytes
    checksum: str  # SHA-256 hash
    version: int = 1
    version_label: str = "v1"
    version_notes: str = ""
    is_active: bool = True
    status: AssetStatus = AssetStatus.ACTIVE

class DigitalAssetCreate(BaseModel):
    product_id: str
    variant_id: Optional[str] = None
    original_name: str
    mime_type: str
    size: int
    checksum: str
    version_label: str = "v1"
    version_notes: str = ""

class DigitalAsset(DigitalAssetBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    tenant_id: str = "default"
    product_id: str
    variant_id: Optional[str] = None
    storage_key: str  # S3 key/path
    uploaded_by: str = ""
    uploaded_at: datetime = Field(default_factory=utc_now)
    # Processing status
    processed: bool = False
    processed_at: Optional[datetime] = None
    processing_error: Optional[str] = None

class DigitalAssetResponse(BaseModel):
    id: str
    product_id: str
    variant_id: Optional[str]
    file_name: str
    original_name: str
    mime_type: str
    size: int
    version: int
    version_label: str
    version_notes: str
    is_active: bool
    status: str
    uploaded_at: datetime
    download_count: int = 0

# ================== ENTITLEMENT ==================
class EntitlementBase(BaseModel):
    order_id: str
    product_id: str
    customer_email: str
    customer_id: Optional[str] = None

class EntitlementCreate(EntitlementBase):
    pass

class Entitlement(EntitlementBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    tenant_id: str = "default"
    status: EntitlementStatus = EntitlementStatus.ACTIVE
    granted_at: datetime = Field(default_factory=utc_now)
    expires_at: Optional[datetime] = None
    revoked_at: Optional[datetime] = None
    revoke_reason: Optional[str] = None
    # Access tracking
    download_count: int = 0
    last_download_at: Optional[datetime] = None

# ================== DOWNLOAD LOG ==================
class DownloadLog(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    tenant_id: str = "default"
    asset_id: str
    product_id: str
    entitlement_id: Optional[str] = None
    order_id: Optional[str] = None
    customer_email: Optional[str] = None
    customer_id: Optional[str] = None
    # Request info
    ip_address: str = ""
    user_agent: str = ""
    # Result
    status: DownloadStatus = DownloadStatus.SUCCESS
    error_message: Optional[str] = None
    # Timestamps
    requested_at: datetime = Field(default_factory=utc_now)
    completed_at: Optional[datetime] = None
    # File info at time of download
    asset_version: int = 1
    file_size: int = 0

# ================== DELIVERY RECORD ==================
class DeliveryRecord(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    tenant_id: str = "default"
    order_id: str
    product_id: str
    entitlement_id: str
    customer_email: str
    # Delivery details
    delivery_method: str = "email"  # email, download_page
    delivered_at: datetime = Field(default_factory=utc_now)
    email_sent: bool = False
    email_sent_at: Optional[datetime] = None
    # Access link
    access_token: str = Field(default_factory=generate_uuid)
    access_expires_at: Optional[datetime] = None

# ================== SIGNED URL RESPONSE ==================
class SignedUrlResponse(BaseModel):
    url: str
    expires_at: datetime
    asset_id: str
    file_name: str
    size: int

# ================== JOB MODELS ==================
class JobStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"

class Job(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    tenant_id: str = "default"
    job_type: str  # asset_processing, email_delivery, webhook_dispatch
    payload: dict = {}
    status: JobStatus = JobStatus.PENDING
    priority: int = 0  # Higher = more priority
    attempts: int = 0
    max_attempts: int = 3
    created_at: datetime = Field(default_factory=utc_now)
    started_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    error_message: Optional[str] = None
    result: Optional[dict] = None
