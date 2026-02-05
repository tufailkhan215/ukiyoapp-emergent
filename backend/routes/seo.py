# SEO and Page Meta management routes
from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime, timezone
from typing import List

from models.schemas import PageSEO, PageSEOCreate, PageSEOUpdate
from utils.auth import get_current_user

router = APIRouter(prefix="/seo", tags=["SEO"])

db: AsyncIOMotorDatabase = None

def init_db(database: AsyncIOMotorDatabase):
    global db
    db = database

# Default pages to manage SEO for
DEFAULT_PAGES = [
    {"page_slug": "home", "meta_title": "Ukiyo Productions | Creative Branding & AI Automation", "meta_description": "Premium creative branding, content strategy, and AI-powered automation for ambitious brands."},
    {"page_slug": "about", "meta_title": "About Us | Ukiyo Productions", "meta_description": "Meet the team behind Ukiyo Productions - a marketing and branding tech powerhouse."},
    {"page_slug": "services", "meta_title": "Our Services | Ukiyo Productions", "meta_description": "Brand strategy, content creation, AI automation, and digital transformation services."},
    {"page_slug": "contact", "meta_title": "Contact Us | Ukiyo Productions", "meta_description": "Get in touch with Ukiyo Productions for your next creative project."},
    {"page_slug": "gallery", "meta_title": "Our Work | Ukiyo Productions", "meta_description": "Explore our portfolio of brand transformations and creative campaigns."},
    {"page_slug": "membership", "meta_title": "Membership | Ukiyo Productions", "meta_description": "Access premium templates, courses, and AI tools with Ukiyo membership."},
    {"page_slug": "blog", "meta_title": "Blog | Ukiyo Productions", "meta_description": "Insights, tips, and strategies for modern brand building."},
]

@router.get("/pages", response_model=List[PageSEO])
async def get_all_page_seo():
    """Get SEO settings for all pages."""
    pages = await db.page_seo.find({}, {"_id": 0}).to_list(100)
    
    # Convert datetime strings
    for page in pages:
        if page.get("updated_at") and isinstance(page["updated_at"], str):
            page["updated_at"] = datetime.fromisoformat(page["updated_at"])
    
    return pages

@router.get("/pages/{page_slug}", response_model=PageSEO)
async def get_page_seo(page_slug: str):
    """Get SEO settings for a specific page."""
    page = await db.page_seo.find_one({"page_slug": page_slug}, {"_id": 0})
    if not page:
        raise HTTPException(status_code=404, detail="Page SEO not found")
    
    if page.get("updated_at") and isinstance(page["updated_at"], str):
        page["updated_at"] = datetime.fromisoformat(page["updated_at"])
    
    return page

@router.post("/pages", response_model=PageSEO)
async def create_page_seo(
    seo_data: PageSEOCreate,
    current_user: dict = Depends(get_current_user)
):
    """Create SEO settings for a page."""
    # Check if exists
    existing = await db.page_seo.find_one({"page_slug": seo_data.page_slug}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="SEO settings already exist for this page. Use PUT to update.")
    
    page_seo = PageSEO(**seo_data.model_dump())
    page_dict = page_seo.model_dump()
    page_dict["updated_at"] = page_dict["updated_at"].isoformat()
    
    await db.page_seo.insert_one(page_dict)
    return page_seo

@router.put("/pages/{page_slug}", response_model=PageSEO)
async def update_page_seo(
    page_slug: str,
    seo_data: PageSEOUpdate,
    current_user: dict = Depends(get_current_user)
):
    """Update SEO settings for a page."""
    existing = await db.page_seo.find_one({"page_slug": page_slug}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Page SEO not found")
    
    update_dict = {k: v for k, v in seo_data.model_dump().items() if v is not None}
    update_dict["updated_at"] = datetime.now(timezone.utc).isoformat()
    
    await db.page_seo.update_one({"page_slug": page_slug}, {"$set": update_dict})
    
    updated = await db.page_seo.find_one({"page_slug": page_slug}, {"_id": 0})
    if updated.get("updated_at") and isinstance(updated["updated_at"], str):
        updated["updated_at"] = datetime.fromisoformat(updated["updated_at"])
    
    return updated

@router.post("/setup-defaults")
async def setup_default_seo(current_user: dict = Depends(get_current_user)):
    """Initialize default SEO settings for all pages."""
    created = []
    for page in DEFAULT_PAGES:
        existing = await db.page_seo.find_one({"page_slug": page["page_slug"]}, {"_id": 0})
        if not existing:
            page_seo = PageSEO(**page)
            page_dict = page_seo.model_dump()
            page_dict["updated_at"] = page_dict["updated_at"].isoformat()
            await db.page_seo.insert_one(page_dict)
            created.append(page["page_slug"])
    
    return {"message": f"Created SEO settings for: {', '.join(created) if created else 'No new pages (all exist)'}"}

@router.get("/sitemap")
async def generate_sitemap():
    """Generate sitemap data for the website."""
    base_url = "https://ukiyoprod.com"
    
    # Static pages
    pages = [
        {"url": f"{base_url}/", "priority": "1.0", "changefreq": "weekly"},
        {"url": f"{base_url}/about", "priority": "0.8", "changefreq": "monthly"},
        {"url": f"{base_url}/services", "priority": "0.9", "changefreq": "monthly"},
        {"url": f"{base_url}/contact", "priority": "0.7", "changefreq": "monthly"},
        {"url": f"{base_url}/gallery", "priority": "0.8", "changefreq": "weekly"},
        {"url": f"{base_url}/membership", "priority": "0.8", "changefreq": "weekly"},
        {"url": f"{base_url}/blog", "priority": "0.9", "changefreq": "daily"},
    ]
    
    # Add blog posts
    posts = await db.blog_posts.find({"status": "published"}, {"_id": 0, "slug": 1, "updated_at": 1}).to_list(1000)
    for post in posts:
        pages.append({
            "url": f"{base_url}/blog/{post['slug']}",
            "priority": "0.7",
            "changefreq": "weekly",
            "lastmod": post.get("updated_at", "")
        })
    
    return {"pages": pages}
