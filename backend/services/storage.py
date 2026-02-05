# Storage Service - S3-compatible file storage with signed URLs
import os
import hashlib
import hmac
import base64
from datetime import datetime, timezone, timedelta
from pathlib import Path
from typing import Optional, BinaryIO
import uuid
import aiofiles
import logging

logger = logging.getLogger(__name__)

# Configuration
STORAGE_BACKEND = os.environ.get("STORAGE_BACKEND", "local")  # local, s3
S3_BUCKET = os.environ.get("S3_BUCKET", "ukiyo-assets")
S3_REGION = os.environ.get("S3_REGION", "us-east-1")
S3_ACCESS_KEY = os.environ.get("S3_ACCESS_KEY", "")
S3_SECRET_KEY = os.environ.get("S3_SECRET_KEY", "")
S3_ENDPOINT = os.environ.get("S3_ENDPOINT", "")  # For S3-compatible services

# Local storage path (for development)
LOCAL_STORAGE_PATH = Path("/app/backend/storage/assets")
LOCAL_STORAGE_PATH.mkdir(parents=True, exist_ok=True)

# Signing secret for local signed URLs
SIGNING_SECRET = os.environ.get("SIGNING_SECRET")
if not SIGNING_SECRET:
    raise RuntimeError("SIGNING_SECRET environment variable is required")

class StorageService:
    """
    Unified storage service supporting local filesystem and S3-compatible storage.
    """
    
    def __init__(self, tenant_id: str = "default"):
        self.tenant_id = tenant_id
        self.backend = STORAGE_BACKEND
    
    def _generate_storage_key(self, product_id: str, filename: str, version: int) -> str:
        """Generate a unique storage key for the asset."""
        ext = Path(filename).suffix
        unique_id = str(uuid.uuid4())[:8]
        return f"{self.tenant_id}/products/{product_id}/v{version}/{unique_id}{ext}"
    
    def _compute_checksum(self, data: bytes) -> str:
        """Compute SHA-256 checksum of file data."""
        return hashlib.sha256(data).hexdigest()
    
    async def upload_file(
        self,
        file_data: bytes,
        product_id: str,
        original_filename: str,
        version: int = 1
    ) -> dict:
        """
        Upload a file to storage.
        Returns metadata including storage_key, checksum, size.
        """
        storage_key = self._generate_storage_key(product_id, original_filename, version)
        checksum = self._compute_checksum(file_data)
        size = len(file_data)
        
        if self.backend == "local":
            await self._upload_local(storage_key, file_data)
        else:
            await self._upload_s3(storage_key, file_data)
        
        logger.info(f"Uploaded file: {storage_key} ({size} bytes)")
        
        return {
            "storage_key": storage_key,
            "checksum": checksum,
            "size": size,
            "file_name": Path(storage_key).name
        }
    
    async def _upload_local(self, storage_key: str, file_data: bytes):
        """Upload file to local filesystem."""
        file_path = LOCAL_STORAGE_PATH / storage_key
        file_path.parent.mkdir(parents=True, exist_ok=True)
        
        async with aiofiles.open(file_path, 'wb') as f:
            await f.write(file_data)
    
    async def _upload_s3(self, storage_key: str, file_data: bytes):
        """Upload file to S3-compatible storage."""
        try:
            import aioboto3
            
            session = aioboto3.Session()
            config = {
                "aws_access_key_id": S3_ACCESS_KEY,
                "aws_secret_access_key": S3_SECRET_KEY,
                "region_name": S3_REGION
            }
            if S3_ENDPOINT:
                config["endpoint_url"] = S3_ENDPOINT
            
            async with session.client('s3', **config) as s3:
                await s3.put_object(
                    Bucket=S3_BUCKET,
                    Key=storage_key,
                    Body=file_data
                )
        except ImportError:
            logger.warning("aioboto3 not installed, falling back to local storage")
            await self._upload_local(storage_key, file_data)
    
    async def delete_file(self, storage_key: str) -> bool:
        """Delete a file from storage (soft delete - just marks as deleted in DB)."""
        # For safety, we don't actually delete files from storage
        # The DB record is marked as deleted instead
        logger.info(f"Soft delete requested for: {storage_key}")
        return True
    
    async def get_file(self, storage_key: str) -> Optional[bytes]:
        """Retrieve file data (used internally, not for public downloads)."""
        if self.backend == "local":
            return await self._get_local(storage_key)
        else:
            return await self._get_s3(storage_key)
    
    async def _get_local(self, storage_key: str) -> Optional[bytes]:
        """Get file from local filesystem."""
        file_path = LOCAL_STORAGE_PATH / storage_key
        if not file_path.exists():
            return None
        
        async with aiofiles.open(file_path, 'rb') as f:
            return await f.read()
    
    async def _get_s3(self, storage_key: str) -> Optional[bytes]:
        """Get file from S3."""
        try:
            import aioboto3
            
            session = aioboto3.Session()
            config = {
                "aws_access_key_id": S3_ACCESS_KEY,
                "aws_secret_access_key": S3_SECRET_KEY,
                "region_name": S3_REGION
            }
            if S3_ENDPOINT:
                config["endpoint_url"] = S3_ENDPOINT
            
            async with session.client('s3', **config) as s3:
                response = await s3.get_object(Bucket=S3_BUCKET, Key=storage_key)
                return await response['Body'].read()
        except Exception as e:
            logger.error(f"Failed to get file from S3: {e}")
            return None
    
    def generate_signed_url(
        self,
        storage_key: str,
        file_name: str,
        expires_in_seconds: int = 3600  # 1 hour default
    ) -> dict:
        """
        Generate a time-limited signed URL for file download.
        """
        expires_at = datetime.now(timezone.utc) + timedelta(seconds=expires_in_seconds)
        expires_timestamp = int(expires_at.timestamp())
        
        if self.backend == "local":
            return self._generate_local_signed_url(storage_key, file_name, expires_timestamp)
        else:
            return self._generate_s3_signed_url(storage_key, file_name, expires_in_seconds)
    
    def _generate_local_signed_url(
        self,
        storage_key: str,
        file_name: str,
        expires_timestamp: int
    ) -> dict:
        """Generate signed URL for local storage."""
        # Create signature
        message = f"{storage_key}:{expires_timestamp}:{self.tenant_id}"
        signature = hmac.new(
            SIGNING_SECRET.encode(),
            message.encode(),
            hashlib.sha256
        ).hexdigest()[:32]
        
        # Build URL (will be handled by a download endpoint)
        base_url = os.environ.get("BACKEND_URL", "")
        url = f"{base_url}/api/digital-products/download/{storage_key}?expires={expires_timestamp}&sig={signature}&tenant={self.tenant_id}"
        
        return {
            "url": url,
            "expires_at": datetime.fromtimestamp(expires_timestamp, tz=timezone.utc),
            "signature": signature
        }
    
    def _generate_s3_signed_url(
        self,
        storage_key: str,
        file_name: str,
        expires_in_seconds: int
    ) -> dict:
        """Generate pre-signed URL for S3."""
        try:
            import boto3
            from botocore.config import Config
            
            config = Config(signature_version='s3v4')
            client_kwargs = {
                "aws_access_key_id": S3_ACCESS_KEY,
                "aws_secret_access_key": S3_SECRET_KEY,
                "region_name": S3_REGION,
                "config": config
            }
            if S3_ENDPOINT:
                client_kwargs["endpoint_url"] = S3_ENDPOINT
            
            s3 = boto3.client('s3', **client_kwargs)
            
            url = s3.generate_presigned_url(
                'get_object',
                Params={
                    'Bucket': S3_BUCKET,
                    'Key': storage_key,
                    'ResponseContentDisposition': f'attachment; filename="{file_name}"'
                },
                ExpiresIn=expires_in_seconds
            )
            
            return {
                "url": url,
                "expires_at": datetime.now(timezone.utc) + timedelta(seconds=expires_in_seconds),
                "signature": "s3-presigned"
            }
        except ImportError:
            logger.warning("boto3 not installed, using local signed URL")
            return self._generate_local_signed_url(
                storage_key,
                file_name,
                int((datetime.now(timezone.utc) + timedelta(seconds=expires_in_seconds)).timestamp())
            )
    
    def verify_signature(
        self,
        storage_key: str,
        expires_timestamp: int,
        signature: str,
        tenant_id: str
    ) -> bool:
        """Verify a signed URL signature."""
        message = f"{storage_key}:{expires_timestamp}:{tenant_id}"
        expected_sig = hmac.new(
            SIGNING_SECRET.encode(),
            message.encode(),
            hashlib.sha256
        ).hexdigest()[:32]
        
        # Check expiration
        if datetime.now(timezone.utc).timestamp() > expires_timestamp:
            return False
        
        # Constant-time comparison to prevent timing attacks
        return hmac.compare_digest(signature, expected_sig)


# Singleton instance
_storage_service = None

def get_storage_service(tenant_id: str = "default") -> StorageService:
    """Get or create storage service instance."""
    return StorageService(tenant_id)
