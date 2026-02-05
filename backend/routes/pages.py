# Page Content Management API Routes
from fastapi import APIRouter, HTTPException, Depends
from typing import List, Optional
from datetime import datetime, timezone
from models.schemas import (
    PageContent, PageContentCreate, PageContentUpdate, 
    PageSection, SectionField, PageContentHistory
)
from utils.auth import get_current_user
import os

router = APIRouter(prefix="/pages", tags=["pages"])

# MongoDB connection
from motor.motor_asyncio import AsyncIOMotorClient
MONGO_URL = os.environ.get("MONGO_URL", "mongodb://localhost:27017")
DB_NAME = os.environ.get("DB_NAME", "test_database")
client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

# ================== DEFAULT PAGE TEMPLATES ==================
def get_default_pages():
    """Returns default page content templates"""
    return [
        {
            "page_id": "home",
            "page_name": "Homepage",
            "slug": "/",
            "sections": [
                {
                    "id": "hero",
                    "type": "hero",
                    "name": "Hero Section",
                    "enabled": True,
                    "order": 0,
                    "fields": [
                        {"id": "headline", "type": "text", "label": "Headline", "value": "WE BUILD BRANDS", "placeholder": "Main headline"},
                        {"id": "subheadline", "type": "text", "label": "Subheadline", "value": "THAT PRINT MONEY", "placeholder": "Secondary headline"},
                        {"id": "description", "type": "textarea", "label": "Description", "value": "Premium brand development, AI automation, and content production for businesses ready to dominate their market.", "placeholder": "Hero description"},
                        {"id": "cta_text", "type": "text", "label": "CTA Button Text", "value": "Start Your Project", "placeholder": "Button text"},
                        {"id": "cta_link", "type": "link", "label": "CTA Button Link", "value": "/contact", "placeholder": "/contact"},
                        {"id": "secondary_cta_text", "type": "text", "label": "Secondary CTA Text", "value": "View Our Work", "placeholder": "Secondary button"},
                        {"id": "secondary_cta_link", "type": "link", "label": "Secondary CTA Link", "value": "/work", "placeholder": "/work"},
                    ]
                },
                {
                    "id": "trusted_by",
                    "type": "trusted_by",
                    "name": "Trusted By Section",
                    "enabled": True,
                    "order": 1,
                    "fields": [
                        {"id": "title", "type": "text", "label": "Section Title", "value": "Brands That Trust Us", "placeholder": "Section title"},
                        {"id": "subtitle", "type": "textarea", "label": "Subtitle", "value": "We've partnered with some of the most recognizable brands in the world.", "placeholder": "Section subtitle"},
                        {"id": "logos", "type": "list", "label": "Brand Logos", "value": "NIKE,SPOTIFY,APPLE,ADIDAS,WANDRD,COACHELLA,SXSW,POLAROID", "placeholder": "Comma-separated brand names"},
                    ]
                },
                {
                    "id": "big_statement",
                    "type": "statement",
                    "name": "Big Statement Carousel",
                    "enabled": True,
                    "order": 2,
                    "fields": [
                        {"id": "label1", "type": "text", "label": "Slide 1 Label", "value": "Our Philosophy", "placeholder": "Label"},
                        {"id": "quote1", "type": "textarea", "label": "Slide 1 Quote", "value": "Brand strategy, identity, and experience built for growth at scale.", "placeholder": "Quote"},
                        {"id": "subtext1", "type": "textarea", "label": "Slide 1 Subtext", "value": "We believe in creating brands that don't just look good—they perform.", "placeholder": "Subtext"},
                        {"id": "label2", "type": "text", "label": "Slide 2 Label", "value": "Our Mission", "placeholder": "Label"},
                        {"id": "quote2", "type": "textarea", "label": "Slide 2 Quote", "value": "To empower bold brands with AI-driven innovation and creative excellence.", "placeholder": "Quote"},
                        {"id": "subtext2", "type": "textarea", "label": "Slide 2 Subtext", "value": "We exist to turn ambitious ideas into market-defining realities.", "placeholder": "Subtext"},
                        {"id": "label3", "type": "text", "label": "Slide 3 Label", "value": "Our Standard", "placeholder": "Label"},
                        {"id": "quote3", "type": "textarea", "label": "Slide 3 Quote", "value": "Excellence isn't optional. We deliver legendary work or we don't deliver at all.", "placeholder": "Quote"},
                        {"id": "subtext3", "type": "textarea", "label": "Slide 3 Subtext", "value": "Every project receives our full dedication—no shortcuts, no compromises.", "placeholder": "Subtext"},
                    ]
                },
                {
                    "id": "transformation",
                    "type": "transformation",
                    "name": "Transformation Section",
                    "enabled": True,
                    "order": 3,
                    "fields": [
                        {"id": "title", "type": "text", "label": "Section Title", "value": "The Ukiyo Effect", "placeholder": "Title"},
                        {"id": "subtitle", "type": "textarea", "label": "Subtitle", "value": "Watch what happens when strategy meets execution.", "placeholder": "Subtitle"},
                    ]
                },
                {
                    "id": "services_preview",
                    "type": "services",
                    "name": "Services Preview",
                    "enabled": True,
                    "order": 4,
                    "fields": [
                        {"id": "title", "type": "text", "label": "Section Title", "value": "What We Do", "placeholder": "Title"},
                        {"id": "subtitle", "type": "textarea", "label": "Subtitle", "value": "Full-service brand development for the digital age.", "placeholder": "Subtitle"},
                        {"id": "cta_text", "type": "text", "label": "CTA Text", "value": "View All Services", "placeholder": "Button text"},
                        {"id": "cta_link", "type": "link", "label": "CTA Link", "value": "/services", "placeholder": "/services"},
                    ]
                },
                {
                    "id": "stats",
                    "type": "stats",
                    "name": "Stats Section",
                    "enabled": True,
                    "order": 5,
                    "fields": [
                        {"id": "stat1_value", "type": "text", "label": "Stat 1 Value", "value": "$50M+", "placeholder": "Value"},
                        {"id": "stat1_label", "type": "text", "label": "Stat 1 Label", "value": "Revenue Generated", "placeholder": "Label"},
                        {"id": "stat2_value", "type": "text", "label": "Stat 2 Value", "value": "150+", "placeholder": "Value"},
                        {"id": "stat2_label", "type": "text", "label": "Stat 2 Label", "value": "Projects Delivered", "placeholder": "Label"},
                        {"id": "stat3_value", "type": "text", "label": "Stat 3 Value", "value": "98%", "placeholder": "Value"},
                        {"id": "stat3_label", "type": "text", "label": "Stat 3 Label", "value": "Client Satisfaction", "placeholder": "Label"},
                        {"id": "stat4_value", "type": "text", "label": "Stat 4 Value", "value": "24hr", "placeholder": "Value"},
                        {"id": "stat4_label", "type": "text", "label": "Stat 4 Label", "value": "Response Time", "placeholder": "Label"},
                    ]
                },
                {
                    "id": "testimonials",
                    "type": "testimonials",
                    "name": "Testimonials Section",
                    "enabled": True,
                    "order": 6,
                    "fields": [
                        {"id": "title", "type": "text", "label": "Section Title", "value": "What Our Clients Say", "placeholder": "Title"},
                    ]
                },
                {
                    "id": "cta",
                    "type": "cta",
                    "name": "Call to Action",
                    "enabled": True,
                    "order": 7,
                    "fields": [
                        {"id": "title", "type": "text", "label": "CTA Title", "value": "Let's create something legendary", "placeholder": "Title"},
                        {"id": "subtitle", "type": "textarea", "label": "CTA Subtitle", "value": "Ready to transform your brand into a market leader?", "placeholder": "Subtitle"},
                        {"id": "button_text", "type": "text", "label": "Button Text", "value": "Start Your Project", "placeholder": "Button text"},
                        {"id": "button_link", "type": "link", "label": "Button Link", "value": "/contact", "placeholder": "/contact"},
                    ]
                },
            ],
            "seo": {
                "meta_title": "Ukiyo Productions | Premium Brand Development",
                "meta_description": "We build brands that print money. Premium brand development, AI automation, and content production.",
                "og_image": "/og-image.jpg"
            },
            "status": "published"
        },
        {
            "page_id": "about",
            "page_name": "About Page",
            "slug": "/about",
            "sections": [
                {
                    "id": "hero",
                    "type": "hero",
                    "name": "About Hero",
                    "enabled": True,
                    "order": 0,
                    "fields": [
                        {"id": "headline", "type": "text", "label": "Headline", "value": "WHO WE ARE", "placeholder": "Headline"},
                        {"id": "subheadline", "type": "textarea", "label": "Subheadline", "value": "A team of strategists, creators, and technologists building the future of brand.", "placeholder": "Subheadline"},
                    ]
                },
                {
                    "id": "impact_stats",
                    "type": "stats",
                    "name": "Impact Stats",
                    "enabled": True,
                    "order": 1,
                    "fields": [
                        {"id": "stat1_value", "type": "text", "label": "Stat 1 Value", "value": "150+", "placeholder": "Value"},
                        {"id": "stat1_label", "type": "text", "label": "Stat 1 Label", "value": "Brands Transformed", "placeholder": "Label"},
                        {"id": "stat2_value", "type": "text", "label": "Stat 2 Value", "value": "$50M+", "placeholder": "Value"},
                        {"id": "stat2_label", "type": "text", "label": "Stat 2 Label", "value": "Revenue Generated", "placeholder": "Label"},
                        {"id": "stat3_value", "type": "text", "label": "Stat 3 Value", "value": "12", "placeholder": "Value"},
                        {"id": "stat3_label", "type": "text", "label": "Stat 3 Label", "value": "Countries Reached", "placeholder": "Label"},
                    ]
                },
                {
                    "id": "mission",
                    "type": "content",
                    "name": "Mission Section",
                    "enabled": True,
                    "order": 2,
                    "fields": [
                        {"id": "title", "type": "text", "label": "Title", "value": "Our Mission", "placeholder": "Title"},
                        {"id": "content", "type": "textarea", "label": "Content", "value": "To empower businesses with world-class brand development, cutting-edge AI automation, and compelling content that drives real results.", "placeholder": "Mission statement"},
                    ]
                },
                {
                    "id": "values",
                    "type": "values",
                    "name": "Values Section",
                    "enabled": True,
                    "order": 3,
                    "fields": [
                        {"id": "title", "type": "text", "label": "Section Title", "value": "What We Stand For", "placeholder": "Title"},
                        {"id": "value1_title", "type": "text", "label": "Value 1 Title", "value": "Excellence", "placeholder": "Value name"},
                        {"id": "value1_desc", "type": "textarea", "label": "Value 1 Description", "value": "We don't do 'good enough'. Every project gets our absolute best.", "placeholder": "Description"},
                        {"id": "value2_title", "type": "text", "label": "Value 2 Title", "value": "Innovation", "placeholder": "Value name"},
                        {"id": "value2_desc", "type": "textarea", "label": "Value 2 Description", "value": "We stay ahead of trends and bring cutting-edge solutions to every challenge.", "placeholder": "Description"},
                        {"id": "value3_title", "type": "text", "label": "Value 3 Title", "value": "Results", "placeholder": "Value name"},
                        {"id": "value3_desc", "type": "textarea", "label": "Value 3 Description", "value": "Beautiful work that doesn't convert is just art. We build brands that perform.", "placeholder": "Description"},
                    ]
                },
            ],
            "seo": {
                "meta_title": "About Us | Ukiyo Productions",
                "meta_description": "Meet the team behind Ukiyo Productions. Strategists, creators, and technologists building the future of brand.",
                "og_image": "/og-about.jpg"
            },
            "status": "published"
        },
        {
            "page_id": "contact",
            "page_name": "Contact Page",
            "slug": "/contact",
            "sections": [
                {
                    "id": "hero",
                    "type": "hero",
                    "name": "Contact Hero",
                    "enabled": True,
                    "order": 0,
                    "fields": [
                        {"id": "headline", "type": "text", "label": "Headline", "value": "START YOUR TRANSFORMATION", "placeholder": "Headline"},
                        {"id": "subheadline", "type": "textarea", "label": "Subheadline", "value": "Ready to elevate your brand? Tell us about your project and let's create something extraordinary together.", "placeholder": "Subheadline"},
                    ]
                },
                {
                    "id": "contact_info",
                    "type": "contact_info",
                    "name": "Contact Information",
                    "enabled": True,
                    "order": 1,
                    "fields": [
                        {"id": "email", "type": "text", "label": "Email", "value": "hello.ukiyoprod@gmail.com", "placeholder": "contact@example.com"},
                        {"id": "location", "type": "text", "label": "Location", "value": "Nevada County, California", "placeholder": "City, State"},
                        {"id": "hours", "type": "text", "label": "Business Hours", "value": "Mon - Fri: 9AM - 6PM PST", "placeholder": "Hours"},
                        {"id": "response_time", "type": "text", "label": "Response Time", "value": "We respond to all inquiries within 24 hours.", "placeholder": "Response time message"},
                    ]
                },
                {
                    "id": "booking",
                    "type": "booking",
                    "name": "Booking Section",
                    "enabled": True,
                    "order": 2,
                    "fields": [
                        {"id": "title", "type": "text", "label": "Section Title", "value": "Prefer to Talk?", "placeholder": "Title"},
                        {"id": "description", "type": "textarea", "label": "Description", "value": "Schedule a free 30-minute consultation to discuss your project goals.", "placeholder": "Description"},
                        {"id": "tidycal_path", "type": "text", "label": "TidyCal Path", "value": "salesautomateiq/consultation", "placeholder": "your-tidycal-path"},
                    ]
                },
            ],
            "seo": {
                "meta_title": "Contact Us | Ukiyo Productions",
                "meta_description": "Get in touch with Ukiyo Productions. Let's discuss your next project.",
                "og_image": "/og-contact.jpg"
            },
            "status": "published"
        },
        {
            "page_id": "services",
            "page_name": "Services Page",
            "slug": "/services",
            "sections": [
                {
                    "id": "hero",
                    "type": "hero",
                    "name": "Services Hero",
                    "enabled": True,
                    "order": 0,
                    "fields": [
                        {"id": "headline", "type": "text", "label": "Headline", "value": "OUR SERVICES", "placeholder": "Headline"},
                        {"id": "subheadline", "type": "textarea", "label": "Subheadline", "value": "Full-service brand development for the digital age. Strategy, design, technology, and growth.", "placeholder": "Subheadline"},
                    ]
                },
            ],
            "seo": {
                "meta_title": "Services | Ukiyo Productions",
                "meta_description": "Explore our full range of services: Brand Strategy, AI Automation, Web Development, Content Production, and Growth Marketing.",
                "og_image": "/og-services.jpg"
            },
            "status": "published"
        },
        {
            "page_id": "gallery",
            "page_name": "Gallery Page",
            "slug": "/gallery",
            "sections": [
                {
                    "id": "hero",
                    "type": "hero",
                    "name": "Gallery Hero",
                    "enabled": True,
                    "order": 0,
                    "fields": [
                        {"id": "headline", "type": "text", "label": "Headline", "value": "BRAND ACTIVATIONS", "placeholder": "Headline"},
                        {"id": "subheadline", "type": "textarea", "label": "Subheadline", "value": "Unforgettable experiences that connect brands with their audience.", "placeholder": "Subheadline"},
                    ]
                },
                {
                    "id": "stats",
                    "type": "stats",
                    "name": "Gallery Stats",
                    "enabled": True,
                    "order": 1,
                    "fields": [
                        {"id": "stat1_value", "type": "text", "label": "Stat 1 Value", "value": "50+", "placeholder": "Value"},
                        {"id": "stat1_label", "type": "text", "label": "Stat 1 Label", "value": "Activations", "placeholder": "Label"},
                        {"id": "stat2_value", "type": "text", "label": "Stat 2 Value", "value": "1M+", "placeholder": "Value"},
                        {"id": "stat2_label", "type": "text", "label": "Stat 2 Label", "value": "People Reached", "placeholder": "Label"},
                        {"id": "stat3_value", "type": "text", "label": "Stat 3 Value", "value": "12", "placeholder": "Value"},
                        {"id": "stat3_label", "type": "text", "label": "Stat 3 Label", "value": "Countries", "placeholder": "Label"},
                    ]
                },
            ],
            "seo": {
                "meta_title": "Gallery | Ukiyo Productions",
                "meta_description": "Explore our brand activations and creative work across the globe.",
                "og_image": "/og-gallery.jpg"
            },
            "status": "published"
        },
    ]


# ================== PUBLIC ENDPOINTS ==================
@router.get("/public/{page_id}")
async def get_public_page_content(page_id: str):
    """Get published page content for public display"""
    page = await db.pages.find_one(
        {"page_id": page_id, "status": "published"},
        {"_id": 0}
    )
    
    if not page:
        # Return default content if not in database
        defaults = get_default_pages()
        for p in defaults:
            if p["page_id"] == page_id:
                return p
        raise HTTPException(status_code=404, detail="Page not found")
    
    return page


@router.get("/public")
async def get_all_public_pages():
    """Get all published pages"""
    pages = await db.pages.find(
        {"status": "published"},
        {"_id": 0}
    ).to_list(100)
    
    if not pages:
        return get_default_pages()
    
    return pages


# ================== ADMIN ENDPOINTS ==================
@router.get("/")
async def get_all_pages(current_user: dict = Depends(get_current_user)):
    """Get all pages for admin"""
    pages = await db.pages.find({}, {"_id": 0}).to_list(100)
    
    if not pages:
        # Seed default pages
        defaults = get_default_pages()
        for page_data in defaults:
            page = PageContent(**page_data)
            await db.pages.insert_one(page.model_dump())
        return defaults
    
    return pages


@router.get("/{page_id}")
async def get_page(page_id: str, current_user: dict = Depends(get_current_user)):
    """Get single page content"""
    page = await db.pages.find_one({"page_id": page_id}, {"_id": 0})
    
    if not page:
        # Check defaults
        defaults = get_default_pages()
        for p in defaults:
            if p["page_id"] == page_id:
                # Create in database
                new_page = PageContent(**p)
                await db.pages.insert_one(new_page.model_dump())
                return new_page.model_dump()
        raise HTTPException(status_code=404, detail="Page not found")
    
    return page


@router.put("/{page_id}")
async def update_page(
    page_id: str, 
    update_data: PageContentUpdate,
    current_user: dict = Depends(get_current_user)
):
    """Update page content"""
    # Get existing page
    existing = await db.pages.find_one({"page_id": page_id})
    
    if not existing:
        raise HTTPException(status_code=404, detail="Page not found")
    
    # Save to history before updating
    history_entry = PageContentHistory(
        page_id=page_id,
        content=existing,
        version=existing.get("version", 1),
        created_by=current_user.get("email", "unknown")
    )
    await db.page_history.insert_one(history_entry.model_dump())
    
    # Update page
    update_dict = {k: v for k, v in update_data.model_dump().items() if v is not None}
    update_dict["updated_at"] = datetime.now(timezone.utc)
    update_dict["version"] = existing.get("version", 1) + 1
    
    await db.pages.update_one(
        {"page_id": page_id},
        {"$set": update_dict}
    )
    
    return await db.pages.find_one({"page_id": page_id}, {"_id": 0})


@router.put("/{page_id}/sections")
async def update_page_sections(
    page_id: str,
    sections: List[PageSection],
    current_user: dict = Depends(get_current_user)
):
    """Update page sections (for drag-and-drop reordering)"""
    existing = await db.pages.find_one({"page_id": page_id})
    
    if not existing:
        raise HTTPException(status_code=404, detail="Page not found")
    
    # Save history
    history_entry = PageContentHistory(
        page_id=page_id,
        content=existing,
        version=existing.get("version", 1),
        created_by=current_user.get("email", "unknown")
    )
    await db.page_history.insert_one(history_entry.model_dump())
    
    # Update sections
    sections_data = [s.model_dump() for s in sections]
    await db.pages.update_one(
        {"page_id": page_id},
        {
            "$set": {
                "sections": sections_data,
                "updated_at": datetime.now(timezone.utc),
                "version": existing.get("version", 1) + 1
            }
        }
    )
    
    return {"message": "Sections updated successfully"}


@router.post("/{page_id}/sections")
async def add_section(
    page_id: str,
    section: PageSection,
    current_user: dict = Depends(get_current_user)
):
    """Add a new section to a page"""
    existing = await db.pages.find_one({"page_id": page_id})
    
    if not existing:
        raise HTTPException(status_code=404, detail="Page not found")
    
    sections = existing.get("sections", [])
    sections.append(section.model_dump())
    
    await db.pages.update_one(
        {"page_id": page_id},
        {
            "$set": {
                "sections": sections,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    return {"message": "Section added successfully"}


@router.delete("/{page_id}/sections/{section_id}")
async def delete_section(
    page_id: str,
    section_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete a section from a page"""
    existing = await db.pages.find_one({"page_id": page_id})
    
    if not existing:
        raise HTTPException(status_code=404, detail="Page not found")
    
    sections = [s for s in existing.get("sections", []) if s.get("id") != section_id]
    
    await db.pages.update_one(
        {"page_id": page_id},
        {
            "$set": {
                "sections": sections,
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    return {"message": "Section deleted successfully"}


@router.post("/{page_id}/publish")
async def publish_page(
    page_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Publish a page"""
    await db.pages.update_one(
        {"page_id": page_id},
        {
            "$set": {
                "status": "published",
                "published_at": datetime.now(timezone.utc),
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    return {"message": "Page published successfully"}


@router.post("/{page_id}/unpublish")
async def unpublish_page(
    page_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Unpublish a page (set to draft)"""
    await db.pages.update_one(
        {"page_id": page_id},
        {
            "$set": {
                "status": "draft",
                "updated_at": datetime.now(timezone.utc)
            }
        }
    )
    
    return {"message": "Page unpublished successfully"}


@router.get("/{page_id}/history")
async def get_page_history(
    page_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get page version history"""
    history = await db.page_history.find(
        {"page_id": page_id},
        {"_id": 0}
    ).sort("version", -1).to_list(50)
    
    return history


@router.post("/{page_id}/restore/{version}")
async def restore_page_version(
    page_id: str,
    version: int,
    current_user: dict = Depends(get_current_user)
):
    """Restore a previous page version"""
    history_entry = await db.page_history.find_one(
        {"page_id": page_id, "version": version}
    )
    
    if not history_entry:
        raise HTTPException(status_code=404, detail="Version not found")
    
    # Get current page to save to history
    current = await db.pages.find_one({"page_id": page_id})
    if current:
        history_save = PageContentHistory(
            page_id=page_id,
            content=current,
            version=current.get("version", 1),
            created_by=current_user.get("email", "unknown")
        )
        await db.page_history.insert_one(history_save.model_dump())
    
    # Restore from history
    content = history_entry.get("content", {})
    content["updated_at"] = datetime.now(timezone.utc)
    content["version"] = (current.get("version", 1) if current else 1) + 1
    content.pop("_id", None)
    
    await db.pages.replace_one(
        {"page_id": page_id},
        content,
        upsert=True
    )
    
    return {"message": f"Page restored to version {version}"}


# ================== SECTION TEMPLATES ==================
@router.get("/templates/sections")
async def get_section_templates():
    """Get available section templates"""
    templates = [
        {
            "id": "hero",
            "name": "Hero Section",
            "description": "Large banner with headline and CTA",
            "icon": "layout",
            "fields": [
                {"id": "headline", "type": "text", "label": "Headline", "value": "", "placeholder": "Your headline"},
                {"id": "subheadline", "type": "textarea", "label": "Subheadline", "value": "", "placeholder": "Your subheadline"},
                {"id": "cta_text", "type": "text", "label": "CTA Button Text", "value": "Get Started", "placeholder": "Button text"},
                {"id": "cta_link", "type": "link", "label": "CTA Link", "value": "/contact", "placeholder": "/contact"},
                {"id": "background_image", "type": "image", "label": "Background Image", "value": "", "placeholder": "Image URL"},
            ]
        },
        {
            "id": "stats",
            "name": "Stats Section",
            "description": "Display key metrics and numbers",
            "icon": "bar-chart",
            "fields": [
                {"id": "stat1_value", "type": "text", "label": "Stat 1 Value", "value": "100+", "placeholder": "Value"},
                {"id": "stat1_label", "type": "text", "label": "Stat 1 Label", "value": "Projects", "placeholder": "Label"},
                {"id": "stat2_value", "type": "text", "label": "Stat 2 Value", "value": "50+", "placeholder": "Value"},
                {"id": "stat2_label", "type": "text", "label": "Stat 2 Label", "value": "Clients", "placeholder": "Label"},
                {"id": "stat3_value", "type": "text", "label": "Stat 3 Value", "value": "99%", "placeholder": "Value"},
                {"id": "stat3_label", "type": "text", "label": "Stat 3 Label", "value": "Satisfaction", "placeholder": "Label"},
            ]
        },
        {
            "id": "testimonials",
            "name": "Testimonials",
            "description": "Customer reviews and quotes",
            "icon": "message-square",
            "fields": [
                {"id": "title", "type": "text", "label": "Section Title", "value": "What Our Clients Say", "placeholder": "Title"},
            ]
        },
        {
            "id": "cta",
            "name": "Call to Action",
            "description": "Conversion-focused section",
            "icon": "mouse-pointer",
            "fields": [
                {"id": "title", "type": "text", "label": "Title", "value": "Ready to get started?", "placeholder": "Title"},
                {"id": "subtitle", "type": "textarea", "label": "Subtitle", "value": "", "placeholder": "Subtitle"},
                {"id": "button_text", "type": "text", "label": "Button Text", "value": "Contact Us", "placeholder": "Button text"},
                {"id": "button_link", "type": "link", "label": "Button Link", "value": "/contact", "placeholder": "/contact"},
            ]
        },
        {
            "id": "content",
            "name": "Content Block",
            "description": "Text content with title",
            "icon": "file-text",
            "fields": [
                {"id": "title", "type": "text", "label": "Title", "value": "", "placeholder": "Section title"},
                {"id": "content", "type": "textarea", "label": "Content", "value": "", "placeholder": "Your content here..."},
                {"id": "image", "type": "image", "label": "Image", "value": "", "placeholder": "Image URL"},
            ]
        },
        {
            "id": "features",
            "name": "Features Grid",
            "description": "Showcase features or services",
            "icon": "grid",
            "fields": [
                {"id": "title", "type": "text", "label": "Section Title", "value": "Features", "placeholder": "Title"},
                {"id": "subtitle", "type": "textarea", "label": "Subtitle", "value": "", "placeholder": "Subtitle"},
            ]
        },
        {
            "id": "gallery",
            "name": "Image Gallery",
            "description": "Grid of images",
            "icon": "image",
            "fields": [
                {"id": "title", "type": "text", "label": "Section Title", "value": "Gallery", "placeholder": "Title"},
            ]
        },
        {
            "id": "video",
            "name": "Video Section",
            "description": "Embed video content",
            "icon": "video",
            "fields": [
                {"id": "title", "type": "text", "label": "Title", "value": "", "placeholder": "Title"},
                {"id": "video_url", "type": "text", "label": "Video URL", "value": "", "placeholder": "YouTube or Vimeo URL"},
            ]
        },
    ]
    
    return templates
