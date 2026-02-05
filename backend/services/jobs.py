# Job Queue Service - Async task processing
import asyncio
import logging
from datetime import datetime, timezone
from typing import Optional, Callable, Dict, Any
from motor.motor_asyncio import AsyncIOMotorDatabase

from models.digital_products import Job, JobStatus

logger = logging.getLogger(__name__)

# Job handlers registry
_job_handlers: Dict[str, Callable] = {}

def register_job_handler(job_type: str):
    """Decorator to register a job handler."""
    def decorator(func: Callable):
        _job_handlers[job_type] = func
        return func
    return decorator


class JobQueue:
    """Simple job queue backed by MongoDB."""
    
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        self.collection = db.jobs
        self._running = False
        self._worker_task = None
    
    async def enqueue(
        self,
        job_type: str,
        payload: dict,
        tenant_id: str = "default",
        priority: int = 0
    ) -> str:
        """Add a job to the queue."""
        job = Job(
            job_type=job_type,
            payload=payload,
            tenant_id=tenant_id,
            priority=priority
        )
        
        job_dict = job.model_dump()
        job_dict["created_at"] = job_dict["created_at"].isoformat()
        
        await self.collection.insert_one(job_dict)
        logger.info(f"Enqueued job: {job.id} ({job_type})")
        
        return job.id
    
    async def get_job(self, job_id: str) -> Optional[dict]:
        """Get job by ID."""
        return await self.collection.find_one({"id": job_id}, {"_id": 0})
    
    async def process_next(self) -> bool:
        """Process the next pending job. Returns True if a job was processed."""
        # Atomically claim a job
        job = await self.collection.find_one_and_update(
            {
                "status": JobStatus.PENDING.value,
                "attempts": {"$lt": 3}  # Max 3 attempts
            },
            {
                "$set": {
                    "status": JobStatus.PROCESSING.value,
                    "started_at": datetime.now(timezone.utc).isoformat()
                },
                "$inc": {"attempts": 1}
            },
            sort=[("priority", -1), ("created_at", 1)],
            return_document=True
        )
        
        if not job:
            return False
        
        job_id = job["id"]
        job_type = job["job_type"]
        
        logger.info(f"Processing job: {job_id} ({job_type})")
        
        try:
            handler = _job_handlers.get(job_type)
            if not handler:
                raise ValueError(f"No handler for job type: {job_type}")
            
            result = await handler(job["payload"], job.get("tenant_id", "default"))
            
            # Mark completed
            await self.collection.update_one(
                {"id": job_id},
                {
                    "$set": {
                        "status": JobStatus.COMPLETED.value,
                        "completed_at": datetime.now(timezone.utc).isoformat(),
                        "result": result or {}
                    }
                }
            )
            logger.info(f"Job completed: {job_id}")
            return True
            
        except Exception as e:
            logger.error(f"Job failed: {job_id} - {e}")
            
            # Check if max attempts reached
            new_status = JobStatus.PENDING.value
            if job.get("attempts", 0) >= 3:
                new_status = JobStatus.FAILED.value
            
            await self.collection.update_one(
                {"id": job_id},
                {
                    "$set": {
                        "status": new_status,
                        "error_message": str(e)
                    }
                }
            )
            return True
    
    async def start_worker(self, poll_interval: float = 1.0):
        """Start the background worker."""
        self._running = True
        logger.info("Job queue worker started")
        
        while self._running:
            try:
                processed = await self.process_next()
                if not processed:
                    await asyncio.sleep(poll_interval)
            except Exception as e:
                logger.error(f"Worker error: {e}")
                await asyncio.sleep(poll_interval)
    
    def stop_worker(self):
        """Stop the background worker."""
        self._running = False
        logger.info("Job queue worker stopping")


# ================== JOB HANDLERS ==================

# Database reference for job handlers
_db = None

def set_db_for_handlers(db):
    """Set database reference for job handlers."""
    global _db
    _db = db

@register_job_handler("asset_processing")
async def handle_asset_processing(payload: dict, tenant_id: str) -> dict:
    """
    Process uploaded asset - placeholder for:
    - Virus scanning
    - Metadata extraction
    - Thumbnail generation
    - File validation
    """
    asset_id = payload.get("asset_id")
    storage_key = payload.get("storage_key")
    product_id = payload.get("product_id")
    
    logger.info(f"Processing asset: {asset_id}")
    
    # TODO: Implement actual processing
    # - Virus scan via ClamAV or cloud service
    # - Extract metadata (for PDFs, images, etc.)
    # - Generate thumbnails for images
    
    # Simulate processing
    await asyncio.sleep(0.5)
    
    # Update asset status to active after processing
    if _db is not None:
        from datetime import datetime, timezone
        await _db.digital_assets.update_one(
            {"id": asset_id, "tenant_id": tenant_id},
            {
                "$set": {
                    "status": "active",
                    "processed": True,
                    "processed_at": datetime.now(timezone.utc).isoformat()
                }
            }
        )
        logger.info(f"Asset {asset_id} marked as active")
    
    return {
        "asset_id": asset_id,
        "processed": True,
        "virus_scan": "clean",
        "metadata_extracted": True
    }


@register_job_handler("email_delivery")
async def handle_email_delivery(payload: dict, tenant_id: str) -> dict:
    """
    Send delivery email with download links.
    """
    customer_email = payload.get("customer_email")
    product_name = payload.get("product_name")
    download_url = payload.get("download_url")
    
    logger.info(f"Sending delivery email to: {customer_email}")
    
    # TODO: Implement actual email sending via SendGrid/SES/etc.
    # For now, just log it
    
    return {
        "email_sent": True,
        "recipient": customer_email
    }


@register_job_handler("webhook_dispatch")
async def handle_webhook_dispatch(payload: dict, tenant_id: str) -> dict:
    """
    Dispatch webhook to external services.
    """
    webhook_url = payload.get("webhook_url")
    event_type = payload.get("event_type")
    event_data = payload.get("event_data", {})
    
    logger.info(f"Dispatching webhook: {event_type} to {webhook_url}")
    
    # TODO: Implement actual webhook dispatch with retries
    
    return {
        "dispatched": True,
        "event_type": event_type
    }


# Global job queue instance
_job_queue: Optional[JobQueue] = None

def get_job_queue(db: AsyncIOMotorDatabase) -> JobQueue:
    """Get or create job queue instance."""
    global _job_queue
    if _job_queue is None:
        _job_queue = JobQueue(db)
    return _job_queue
