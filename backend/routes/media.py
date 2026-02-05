# Media upload and management routes
from fastapi import APIRouter, HTTPException, Depends, UploadFile, File, Form, Query
from fastapi.responses import FileResponse
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime, timezone
from typing import List, Optional
import os
import uuid
import aiofiles
from pathlib import Path
import logging

from models.schemas import Media, MediaCreate
from utils.auth import get_current_user

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/media", tags=["Media"])

db: AsyncIOMotorDatabase = None

# Upload directory
UPLOAD_DIR = Path("/app/backend/uploads")
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

# Allowed file types
ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp", "image/svg+xml"]
ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"]
ALLOWED_DOC_TYPES = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]

MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB

def init_db(database: AsyncIOMotorDatabase):
    global db
    db = database

def get_file_type(mime_type: str) -> str:
    """Determine file type from MIME type."""
    if mime_type in ALLOWED_IMAGE_TYPES:
        return "image"
    elif mime_type in ALLOWED_VIDEO_TYPES:
        return "video"
    elif mime_type in ALLOWED_DOC_TYPES:
        return "document"
    return "other"

@router.get("/", response_model=List[Media])
async def get_all_media(
    file_type: Optional[str] = None,
    limit: int = 50,
    skip: int = 0
):
    """Get all media files."""
    query = {}
    if file_type:
        query["file_type"] = file_type
    
    media = await db.media.find(query, {"_id": 0}).sort("uploaded_at", -1).skip(skip).limit(limit).to_list(limit)
    
    for item in media:
        if item.get("uploaded_at") and isinstance(item["uploaded_at"], str):
            item["uploaded_at"] = datetime.fromisoformat(item["uploaded_at"])
    
    return media

@router.get("/{media_id}", response_model=Media)
async def get_media(media_id: str):
    """Get a single media file by ID."""
    media = await db.media.find_one({"id": media_id}, {"_id": 0})
    if not media:
        raise HTTPException(status_code=404, detail="Media not found")
    
    if media.get("uploaded_at") and isinstance(media["uploaded_at"], str):
        media["uploaded_at"] = datetime.fromisoformat(media["uploaded_at"])
    
    return media

@router.post("/upload", response_model=Media)
async def upload_file(
    file: UploadFile = File(...),
    alt_text: str = Form(""),
    current_user: dict = Depends(get_current_user)
):
    """Upload a media file."""
    # Validate file type
    if file.content_type not in ALLOWED_IMAGE_TYPES + ALLOWED_VIDEO_TYPES + ALLOWED_DOC_TYPES:
        raise HTTPException(status_code=400, detail=f"File type {file.content_type} not allowed")
    
    # Read file content
    content = await file.read()
    file_size = len(content)
    
    # Validate file size
    if file_size > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail=f"File too large. Max size is {MAX_FILE_SIZE / 1024 / 1024}MB")
    
    # Generate unique filename
    file_ext = os.path.splitext(file.filename)[1]
    unique_filename = f"{uuid.uuid4()}{file_ext}"
    file_path = UPLOAD_DIR / unique_filename
    
    # Save file
    async with aiofiles.open(file_path, 'wb') as f:
        await f.write(content)
    
    # Create media record
    backend_url = os.environ.get("BACKEND_URL", "")
    media = Media(
        filename=unique_filename,
        original_name=file.filename,
        file_type=get_file_type(file.content_type),
        mime_type=file.content_type,
        size=file_size,
        url=f"{backend_url}/api/media/files/{unique_filename}",
        alt_text=alt_text,
        uploaded_by=current_user["id"]
    )
    
    media_dict = media.model_dump()
    media_dict["uploaded_at"] = media_dict["uploaded_at"].isoformat()
    
    await db.media.insert_one(media_dict)
    
    return media

@router.delete("/{media_id}")
async def delete_media(
    media_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete a media file."""
    media = await db.media.find_one({"id": media_id}, {"_id": 0})
    if not media:
        raise HTTPException(status_code=404, detail="Media not found")
    
    # Delete file from disk
    file_path = UPLOAD_DIR / media["filename"]
    if file_path.exists():
        file_path.unlink()
    
    # Delete from database
    await db.media.delete_one({"id": media_id})
    
    return {"message": "Media deleted successfully"}

@router.put("/{media_id}/alt")
async def update_alt_text(
    media_id: str,
    alt_text: str = Form(...),
    current_user: dict = Depends(get_current_user)
):
    """Update alt text for a media file."""
    result = await db.media.update_one(
        {"id": media_id},
        {"$set": {"alt_text": alt_text}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Media not found")
    
    return {"message": "Alt text updated successfully"}

# ================== FILE SERVING ==================

@router.get("/files/{filename}")
async def serve_media_file(filename: str):
    """Serve uploaded media files."""
    file_path = UPLOAD_DIR / filename
    
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="File not found")
    
    return FileResponse(file_path)

# ================== LIBRARY ENDPOINTS ==================

@router.get("/library/stats")
async def get_media_stats(current_user: dict = Depends(get_current_user)):
    """Get media library statistics."""
    total = await db.media.count_documents({})
    images = await db.media.count_documents({"file_type": "image"})
    documents = await db.media.count_documents({"file_type": "document"})
    videos = await db.media.count_documents({"file_type": "video"})
    
    # Calculate total storage used
    pipeline = [{"$group": {"_id": None, "total_size": {"$sum": "$size"}}}]
    result = await db.media.aggregate(pipeline).to_list(1)
    total_size = result[0]["total_size"] if result else 0
    
    return {
        "total_files": total,
        "images": images,
        "documents": documents,
        "videos": videos,
        "total_size_bytes": total_size,
        "total_size_mb": round(total_size / (1024 * 1024), 2)
    }

