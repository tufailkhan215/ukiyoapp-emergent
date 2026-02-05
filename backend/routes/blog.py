# Blog management routes
from fastapi import APIRouter, HTTPException, status, Depends, Query
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime, timezone
from typing import List, Optional

from models.schemas import (
    BlogPost, BlogPostCreate, BlogPostUpdate, 
    Category, CategoryCreate
)
from utils.auth import get_current_user, generate_slug

router = APIRouter(prefix="/blog", tags=["Blog"])

db: AsyncIOMotorDatabase = None

def init_db(database: AsyncIOMotorDatabase):
    global db
    db = database

# ================== PUBLIC ENDPOINTS (No Auth Required) ==================

@router.get("/public/posts", response_model=List[BlogPost])
async def get_public_posts(
    category: Optional[str] = None,
    limit: int = Query(20, le=100),
    skip: int = 0
):
    """Public endpoint to get published blog posts."""
    query = {"status": "published"}
    if category:
        query["category"] = category
    
    posts = await db.blog_posts.find(query, {"_id": 0}).sort("published_at", -1).skip(skip).limit(limit).to_list(limit)
    
    for post in posts:
        for field in ["created_at", "updated_at", "published_at", "scheduled_at"]:
            if post.get(field) and isinstance(post[field], str):
                post[field] = datetime.fromisoformat(post[field])
    
    return posts

@router.get("/public/posts/{slug_or_id}")
async def get_public_post(slug_or_id: str):
    """Public endpoint to get a single published post by slug or ID."""
    query = {
        "status": "published",
        "$or": [
            {"slug": slug_or_id},
            {"id": slug_or_id}
        ]
    }
    
    post = await db.blog_posts.find_one(query, {"_id": 0})
    
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    # Increment view count
    await db.blog_posts.update_one(
        {"id": post["id"]},
        {"$inc": {"views": 1}}
    )
    
    for field in ["created_at", "updated_at", "published_at", "scheduled_at"]:
        if post.get(field) and isinstance(post[field], str):
            post[field] = datetime.fromisoformat(post[field])
    
    return post

# ================== BLOG POSTS ==================

@router.get("/posts", response_model=List[BlogPost])
async def get_posts(
    status: Optional[str] = None,
    category: Optional[str] = None,
    limit: int = Query(20, le=100),
    skip: int = 0
):
    """Get all blog posts with optional filters."""
    query = {}
    if status:
        query["status"] = status
    if category:
        query["category"] = category
    
    posts = await db.blog_posts.find(query, {"_id": 0}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    
    # Convert datetime strings back to datetime objects
    for post in posts:
        for field in ["created_at", "updated_at", "published_at", "scheduled_at"]:
            if post.get(field) and isinstance(post[field], str):
                post[field] = datetime.fromisoformat(post[field])
    
    return posts

@router.get("/posts/published", response_model=List[BlogPost])
async def get_published_posts(
    category: Optional[str] = None,
    limit: int = Query(20, le=100),
    skip: int = 0
):
    """Get published blog posts (public endpoint)."""
    query = {"status": "published"}
    if category:
        query["category"] = category
    
    posts = await db.blog_posts.find(query, {"_id": 0}).sort("published_at", -1).skip(skip).limit(limit).to_list(limit)
    
    for post in posts:
        for field in ["created_at", "updated_at", "published_at", "scheduled_at"]:
            if post.get(field) and isinstance(post[field], str):
                post[field] = datetime.fromisoformat(post[field])
    
    return posts

@router.get("/posts/{post_id}", response_model=BlogPost)
async def get_post(post_id: str):
    """Get a single blog post by ID."""
    post = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    for field in ["created_at", "updated_at", "published_at", "scheduled_at"]:
        if post.get(field) and isinstance(post[field], str):
            post[field] = datetime.fromisoformat(post[field])
    
    return post

@router.get("/posts/slug/{slug}", response_model=BlogPost)
async def get_post_by_slug(slug: str):
    """Get a blog post by slug (public endpoint)."""
    post = await db.blog_posts.find_one({"slug": slug, "status": "published"}, {"_id": 0})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    # Increment views
    await db.blog_posts.update_one({"slug": slug}, {"$inc": {"views": 1}})
    
    for field in ["created_at", "updated_at", "published_at", "scheduled_at"]:
        if post.get(field) and isinstance(post[field], str):
            post[field] = datetime.fromisoformat(post[field])
    
    return post

@router.post("/posts", response_model=BlogPost)
async def create_post(
    post_data: BlogPostCreate,
    current_user: dict = Depends(get_current_user)
):
    """Create a new blog post."""
    # Auto-generate slug if empty
    if not post_data.slug:
        post_data.slug = generate_slug(post_data.title)
    
    # Check for duplicate slug
    existing = await db.blog_posts.find_one({"slug": post_data.slug}, {"_id": 0})
    if existing:
        post_data.slug = f"{post_data.slug}-{datetime.now().strftime('%Y%m%d%H%M%S')}"
    
    # Create post
    post = BlogPost(
        **post_data.model_dump(),
        author_id=current_user["id"],
        author_name=current_user["name"]
    )
    
    # Set published_at if publishing
    if post.status == "published":
        post.published_at = datetime.now(timezone.utc)
    
    # Convert to dict for MongoDB
    post_dict = post.model_dump()
    for field in ["created_at", "updated_at", "published_at", "scheduled_at"]:
        if post_dict.get(field):
            post_dict[field] = post_dict[field].isoformat()
    
    await db.blog_posts.insert_one(post_dict)
    
    # Update category post count
    await db.categories.update_one(
        {"slug": post.category},
        {"$inc": {"post_count": 1}},
        upsert=False
    )
    
    return post

@router.put("/posts/{post_id}", response_model=BlogPost)
async def update_post(
    post_id: str,
    post_data: BlogPostUpdate,
    current_user: dict = Depends(get_current_user)
):
    """Update a blog post."""
    existing = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Post not found")
    
    # Build update dict
    update_dict = {k: v for k, v in post_data.model_dump().items() if v is not None}
    update_dict["updated_at"] = datetime.now(timezone.utc).isoformat()
    
    # Handle publishing
    if post_data.status == "published" and existing.get("status") != "published":
        update_dict["published_at"] = datetime.now(timezone.utc).isoformat()
    
    # Handle scheduled_at
    if update_dict.get("scheduled_at"):
        update_dict["scheduled_at"] = update_dict["scheduled_at"].isoformat()
    
    await db.blog_posts.update_one({"id": post_id}, {"$set": update_dict})
    
    # Get updated post
    updated = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    for field in ["created_at", "updated_at", "published_at", "scheduled_at"]:
        if updated.get(field) and isinstance(updated[field], str):
            updated[field] = datetime.fromisoformat(updated[field])
    
    return updated

@router.delete("/posts/{post_id}")
async def delete_post(
    post_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete a blog post."""
    post = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    await db.blog_posts.delete_one({"id": post_id})
    
    # Update category post count
    await db.categories.update_one(
        {"slug": post.get("category")},
        {"$inc": {"post_count": -1}},
        upsert=False
    )
    
    return {"message": "Post deleted successfully"}

# ================== CATEGORIES ==================

@router.get("/categories", response_model=List[Category])
async def get_categories():
    """Get all blog categories."""
    categories = await db.categories.find({}, {"_id": 0}).to_list(100)
    return categories

@router.post("/categories", response_model=Category)
async def create_category(
    category_data: CategoryCreate,
    current_user: dict = Depends(get_current_user)
):
    """Create a new category."""
    # Check for duplicate
    existing = await db.categories.find_one({"slug": category_data.slug}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Category already exists")
    
    category = Category(**category_data.model_dump())
    await db.categories.insert_one(category.model_dump())
    
    return category

@router.delete("/categories/{category_id}")
async def delete_category(
    category_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete a category."""
    result = await db.categories.delete_one({"id": category_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Category not found")
    
    return {"message": "Category deleted successfully"}
