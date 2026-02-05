# Case Studies management routes
from fastapi import APIRouter, HTTPException, status, Depends, Query
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime, timezone
from typing import List, Optional

from models.schemas import (
    CaseStudy, CaseStudyCreate, CaseStudyUpdate,
    BrandActivation, BrandActivationCreate, BrandActivationUpdate
)
from utils.auth import get_current_user, generate_slug

router = APIRouter(prefix="/case-studies", tags=["Case Studies"])

db: AsyncIOMotorDatabase = None

def init_db(database: AsyncIOMotorDatabase):
    global db
    db = database

# Helper function to handle datetime serialization
def serialize_datetime_fields(doc: dict, fields: List[str]) -> dict:
    for field in fields:
        if doc.get(field):
            if isinstance(doc[field], datetime):
                doc[field] = doc[field].isoformat()
    return doc

def deserialize_datetime_fields(doc: dict, fields: List[str]) -> dict:
    for field in fields:
        if doc.get(field) and isinstance(doc[field], str):
            try:
                doc[field] = datetime.fromisoformat(doc[field])
            except:
                pass
    return doc

# ================== PUBLIC ENDPOINTS (No Auth Required) ==================

@router.get("/public", response_model=List[CaseStudy])
async def get_public_case_studies(
    category: Optional[str] = None,
    featured: Optional[bool] = None,
    limit: int = Query(50, le=100),
    skip: int = 0
):
    """Public endpoint to get published case studies."""
    query = {"status": "published"}
    if category:
        query["category"] = category
    if featured is not None:
        query["featured"] = featured
    
    cases = await db.case_studies.find(query, {"_id": 0}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    
    datetime_fields = ["created_at", "updated_at", "published_at"]
    for case in cases:
        deserialize_datetime_fields(case, datetime_fields)
    
    return cases

@router.get("/public/{slug_or_id}")
async def get_public_case_study(slug_or_id: str):
    """Public endpoint to get a single published case study by slug or ID."""
    query = {
        "status": "published",
        "$or": [
            {"slug": slug_or_id},
            {"id": slug_or_id}
        ]
    }
    
    case = await db.case_studies.find_one(query, {"_id": 0})
    
    if not case:
        raise HTTPException(status_code=404, detail="Case study not found")
    
    # Increment view count
    await db.case_studies.update_one(
        {"id": case["id"]},
        {"$inc": {"views": 1}}
    )
    
    datetime_fields = ["created_at", "updated_at", "published_at"]
    deserialize_datetime_fields(case, datetime_fields)
    
    return case

# ================== ADMIN CASE STUDY ENDPOINTS ==================

@router.get("/", response_model=List[CaseStudy])
async def get_case_studies(
    status: Optional[str] = None,
    category: Optional[str] = None,
    featured: Optional[bool] = None,
    limit: int = Query(50, le=100),
    skip: int = 0,
    current_user: dict = Depends(get_current_user)
):
    """Get all case studies with optional filters (admin only)."""
    query = {}
    if status:
        query["status"] = status
    if category:
        query["category"] = category
    if featured is not None:
        query["featured"] = featured
    
    cases = await db.case_studies.find(query, {"_id": 0}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    
    datetime_fields = ["created_at", "updated_at", "published_at"]
    for case in cases:
        deserialize_datetime_fields(case, datetime_fields)
    
    return cases

@router.get("/{case_id}", response_model=CaseStudy)
async def get_case_study(
    case_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get a single case study by ID."""
    case = await db.case_studies.find_one(
        {"$or": [{"id": case_id}, {"slug": case_id}]}, 
        {"_id": 0}
    )
    if not case:
        raise HTTPException(status_code=404, detail="Case study not found")
    
    datetime_fields = ["created_at", "updated_at", "published_at"]
    deserialize_datetime_fields(case, datetime_fields)
    
    return case

@router.post("/", response_model=CaseStudy)
async def create_case_study(
    case_data: CaseStudyCreate,
    current_user: dict = Depends(get_current_user)
):
    """Create a new case study."""
    # Auto-generate slug if empty
    if not case_data.slug:
        case_data.slug = generate_slug(case_data.client)
    
    # Check for duplicate slug
    existing = await db.case_studies.find_one({"slug": case_data.slug}, {"_id": 0})
    if existing:
        case_data.slug = f"{case_data.slug}-{datetime.now().strftime('%Y%m%d%H%M%S')}"
    
    # Create case study object
    case = CaseStudy(**case_data.model_dump())
    
    # Set published_at if publishing
    if case.status == "published":
        case.published_at = datetime.now(timezone.utc)
    
    # Convert to dict for MongoDB
    case_dict = case.model_dump()
    datetime_fields = ["created_at", "updated_at", "published_at"]
    serialize_datetime_fields(case_dict, datetime_fields)
    
    await db.case_studies.insert_one(case_dict)
    
    return case

@router.put("/{case_id}", response_model=CaseStudy)
async def update_case_study(
    case_id: str,
    case_data: CaseStudyUpdate,
    current_user: dict = Depends(get_current_user)
):
    """Update a case study."""
    existing = await db.case_studies.find_one(
        {"$or": [{"id": case_id}, {"slug": case_id}]}, 
        {"_id": 0}
    )
    if not existing:
        raise HTTPException(status_code=404, detail="Case study not found")
    
    # Build update dict - only include non-None values
    update_data = case_data.model_dump(exclude_unset=True)
    update_dict = {}
    
    for key, value in update_data.items():
        if value is not None:
            # Handle nested pydantic models
            if hasattr(value, 'model_dump'):
                update_dict[key] = value.model_dump()
            elif isinstance(value, list) and value and hasattr(value[0], 'model_dump'):
                update_dict[key] = [item.model_dump() for item in value]
            else:
                update_dict[key] = value
    
    update_dict["updated_at"] = datetime.now(timezone.utc).isoformat()
    
    # Handle publishing
    if case_data.status == "published" and existing.get("status") != "published":
        update_dict["published_at"] = datetime.now(timezone.utc).isoformat()
    
    await db.case_studies.update_one({"id": existing["id"]}, {"$set": update_dict})
    
    # Get updated case study
    updated = await db.case_studies.find_one({"id": existing["id"]}, {"_id": 0})
    datetime_fields = ["created_at", "updated_at", "published_at"]
    deserialize_datetime_fields(updated, datetime_fields)
    
    return updated

@router.delete("/{case_id}")
async def delete_case_study(
    case_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete a case study."""
    result = await db.case_studies.delete_one(
        {"$or": [{"id": case_id}, {"slug": case_id}]}
    )
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Case study not found")
    
    return {"message": "Case study deleted successfully"}

# ================== BRAND ACTIVATIONS ENDPOINTS ==================

@router.get("/activations/public")
async def get_public_brand_activations():
    """Public endpoint to get all brand activations organized by section."""
    activations = await db.brand_activations.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    
    # Organize by section
    result = {
        "brandShowcase": [],
        "travelExperience": []
    }
    
    for activation in activations:
        if activation.get("section") == "travel_experience":
            result["travelExperience"].append(activation)
        else:
            result["brandShowcase"].append(activation)
    
    return result

@router.get("/activations/all", response_model=List[BrandActivation])
async def get_all_brand_activations(
    section: Optional[str] = None,
    current_user: dict = Depends(get_current_user)
):
    """Get all brand activations (admin only)."""
    query = {}
    if section:
        query["section"] = section
    
    activations = await db.brand_activations.find(query, {"_id": 0}).sort("order", 1).to_list(100)
    
    for activation in activations:
        if activation.get("created_at") and isinstance(activation["created_at"], str):
            activation["created_at"] = datetime.fromisoformat(activation["created_at"])
    
    return activations

@router.post("/activations", response_model=BrandActivation)
async def create_brand_activation(
    activation_data: BrandActivationCreate,
    current_user: dict = Depends(get_current_user)
):
    """Create a new brand activation."""
    activation = BrandActivation(**activation_data.model_dump())
    
    activation_dict = activation.model_dump()
    if activation_dict.get("created_at"):
        activation_dict["created_at"] = activation_dict["created_at"].isoformat()
    
    await db.brand_activations.insert_one(activation_dict)
    
    return activation

@router.put("/activations/{activation_id}", response_model=BrandActivation)
async def update_brand_activation(
    activation_id: str,
    activation_data: BrandActivationUpdate,
    current_user: dict = Depends(get_current_user)
):
    """Update a brand activation."""
    existing = await db.brand_activations.find_one({"id": activation_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Brand activation not found")
    
    update_dict = {k: v for k, v in activation_data.model_dump().items() if v is not None}
    
    await db.brand_activations.update_one({"id": activation_id}, {"$set": update_dict})
    
    updated = await db.brand_activations.find_one({"id": activation_id}, {"_id": 0})
    if updated.get("created_at") and isinstance(updated["created_at"], str):
        updated["created_at"] = datetime.fromisoformat(updated["created_at"])
    
    return updated

@router.delete("/activations/{activation_id}")
async def delete_brand_activation(
    activation_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete a brand activation."""
    result = await db.brand_activations.delete_one({"id": activation_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Brand activation not found")
    
    return {"message": "Brand activation deleted successfully"}

# ================== SEED DATA ENDPOINT ==================

@router.post("/seed")
async def seed_case_studies_from_mock(
    current_user: dict = Depends(get_current_user)
):
    """Seed case studies from the existing mock data. Only works if database is empty."""
    
    # Check if data already exists
    existing_count = await db.case_studies.count_documents({})
    if existing_count > 0:
        return {"message": f"Database already has {existing_count} case studies. Skipping seed."}
    
    # Import mock data - these are the case studies from caseStudiesData.js
    mock_case_studies = [
        {
            "id": "resiklo",
            "slug": "resiklo",
            "client": "Resiklo",
            "title": "E-commerce Website Redesign & UI/UX Improvements",
            "subtitle": "Complete Platform Migration with Automation Integration",
            "category": "E-commerce",
            "industry": "Sustainable Products",
            "hero_image": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80",
            "thumbnail_image": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
            "gallery_images": [
                "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
                "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
            ],
            "featured": True,
            "overview": {
                "challenge": "The client sought our help to transfer their platform to a different website provider while implementing a new UI to replace their old website. Additionally, they requested the integration of automations throughout their e-commerce business for both active and reactive email marketing.",
                "solution": "We collaborated closely with the client to understand their vision for the new e-commerce site and the desired user experience. This allowed us to design a seamless transition strategy, ensuring that the new UI was not only visually appealing but also functional and intuitive.",
                "results": "Successfully migrated the platform, implemented comprehensive email automation, and introduced new payment methods, resulting in significantly improved conversion rates."
            },
            "expectations": [
                "Transition to a new website provider with a user-friendly interface",
                "Implement automations for active and reactive email marketing",
                "Introduce new payment methods to enhance customer accessibility",
                "Create engaging reactive flows to drive traffic and conversions"
            ],
            "outcomes": [
                "Seamless platform migration with zero downtime",
                "Comprehensive email automation system deployed",
                "Multiple payment gateway integrations",
                "Reactive flows capturing and converting visitors"
            ],
            "services": [
                {"title": "Website Design & Creation", "description": "We build effective online ecosystems that boost credibility and drive growth.", "features": ["Content Updates: Fresh visuals and engaging copy", "Functionality Upgrades: Smooth, conversion-focused interactions", "Analytics & Performance: Data tracking to optimize presence"], "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"},
                {"title": "Email Automations", "description": "Targeted campaigns and automated workflows for lead nurturing.", "features": ["Targeted Campaigns: Personalized messages for higher open rates", "Automated Workflows: Timely follow-ups without manual effort", "Performance Tracking: Detailed analytics to refine strategies"], "image": "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80"},
                {"title": "Inventory Optimization", "description": "Enhanced categorization and notification systems for better team collaboration.", "features": ["Enhanced Categorization: Intuitive product organization", "Streamlined Notifications: Real-time alerts for order fulfillment", "Stock Management: Automated inventory tracking"], "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"}
            ],
            "stats": [
                {"value": "340%", "label": "Conversion Increase", "desc": "Month over month growth"},
                {"value": "85%", "label": "Time Saved", "desc": "Through automation"},
                {"value": "4x", "label": "Email Engagement", "desc": "Improved open rates"},
                {"value": "99.9%", "label": "Uptime", "desc": "During migration"}
            ],
            "testimonial": {"quote": "Ukiyo transformed our entire e-commerce operation. The migration was seamless and the new automations have dramatically improved our customer engagement.", "author": "Michael Chen", "role": "Founder", "company": "Resiklo", "image": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80"},
            "related_case_studies": ["fur-traders", "supramood", "dynamic-autoworks"],
            "status": "published"
        },
        {
            "id": "fur-traders",
            "slug": "fur-traders",
            "client": "Fur Traders",
            "title": "E-commerce Website Design & SEO Optimization",
            "subtitle": "Complete Brand Refresh with Content Strategy",
            "category": "E-commerce",
            "industry": "Fashion & Apparel",
            "hero_image": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
            "thumbnail_image": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
            "gallery_images": [
                "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
                "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
                "https://images.unsplash.com/photo-1542744094-24638eff58bb?w=800&q=80",
                "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80"
            ],
            "featured": True,
            "overview": {
                "challenge": "The client aimed to refresh their e-commerce platform with a new design and UI to enhance the purchase flow. Alongside user experience improvements, they sought to integrate active and reactive email marketing automations and consistent content creation for their social channels.",
                "solution": "We refreshed the UI to improve navigation and purchasing ease. Simultaneously, we integrated email automations that address both active and lapsed customers. New payment methods were introduced for flexibility, while reactive flows helped recapture potential buyers.",
                "results": "Achieved a user-friendly design simplifying the buying journey, comprehensive automations, and high-quality content assets boosting online presence."
            },
            "expectations": [
                "A user-friendly design that simplifies the buying journey",
                "Comprehensive automations for active and reactive email marketing",
                "Expanded payment options to improve accessibility",
                "High-quality content assets and social account management"
            ],
            "outcomes": [
                "Intuitive navigation improving user experience",
                "Email automation driving repeat purchases",
                "Social media presence boosting brand awareness",
                "SEO optimization increasing organic traffic"
            ],
            "services": [
                {"title": "Email Automations", "description": "Targeted campaigns and automated workflows for maximum engagement.", "features": ["Targeted Campaigns: Personalized messages that resonate", "Automated Workflows: Timely follow-ups and reminders", "Performance Tracking: Detailed analytics for optimization"], "image": "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80"},
                {"title": "Website Design & Creation", "description": "Building effective online ecosystems that drive growth.", "features": ["Content Updates: Fresh visuals and engaging copy", "Functionality Upgrades: Conversion-focused interactions", "Analytics & Performance: Data-driven optimization"], "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"},
                {"title": "Content Creation & Management", "description": "Crafting engaging narratives that enhance your brand.", "features": ["Creative Development: Captivating articles and visuals", "Content Strategy: Aligned messaging with business goals", "Performance Analysis: Metrics to maximize impact"], "image": "https://images.unsplash.com/photo-1542744094-24638eff58bb?w=800&q=80"},
                {"title": "SEO Optimization", "description": "Enhancing online visibility to drive organic traffic.", "features": ["Keyword Research: Targeting the right audience", "On-Page SEO: Optimized website elements", "Performance Tracking: Refining strategies for results"], "image": "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80"}
            ],
            "stats": [
                {"value": "500%", "label": "Traffic Increase", "desc": "Organic search growth"},
                {"value": "280%", "label": "Revenue Growth", "desc": "Year over year"},
                {"value": "45%", "label": "Engagement Rate", "desc": "Social media"},
                {"value": "12x", "label": "ROI", "desc": "On marketing spend"}
            ],
            "testimonial": {"quote": "The team at Ukiyo transformed our online presence completely. Our engagement rates have never been higher and sales continue to climb month over month.", "author": "Sarah Thompson", "role": "Marketing Director", "company": "Fur Traders", "image": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"},
            "related_case_studies": ["resiklo", "the-place-on-south-pine", "supramood"],
            "status": "published"
        },
        {
            "id": "the-place-on-south-pine",
            "slug": "the-place-on-south-pine",
            "client": "The Place on South Pine",
            "title": "Website Design & Content Strategy",
            "subtitle": "Digital Footprint Refresh with Visual Storytelling",
            "category": "Hospitality",
            "industry": "Restaurant & Dining",
            "hero_image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
            "thumbnail_image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80",
            "gallery_images": [
                "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
                "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
                "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
                "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"
            ],
            "featured": True,
            "overview": {
                "challenge": "The Place on South Pine aimed to refresh their digital footprint through a sleek, user-friendly website overhaul. They also wanted to introduce automated marketing workflows and strengthen brand engagement by developing new social media content.",
                "solution": "We overhauled the site's design to ensure it was both visually striking and easy to navigate. Simultaneously, we deployed automated marketing workflows and produced captivating photos and videos for social channels.",
                "results": "Modernized website layout, implemented automated marketing campaigns, and boosted brand awareness through engaging visual content."
            },
            "expectations": [
                "Modernize the website layout for an elevated user experience",
                "Implement automated marketing campaigns for customer retention",
                "Curate and manage compelling social media content",
                "Boost brand awareness and build deeper audience connections"
            ],
            "outcomes": [
                "Sleek, modern website design",
                "Automated marketing driving repeat visits",
                "Engaging social content increasing followers",
                "Stronger brand identity and recognition"
            ],
            "services": [
                {"title": "Website Design & Creation", "description": "Building effective online ecosystems that boost credibility.", "features": ["Content Updates: Fresh visuals and engaging copy", "Functionality Upgrades: Smooth, conversion-focused interactions", "Analytics & Performance: Data tracking optimization"], "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"},
                {"title": "Content Creation & Management", "description": "Crafting engaging narratives that enhance your brand.", "features": ["Creative Development: Captivating articles and visuals", "Content Strategy: Aligned messaging with goals", "Performance Analysis: Metrics to maximize impact"], "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"},
                {"title": "In-House Photoshoots & Videoshoots", "description": "High-quality visual content showcasing your brand.", "features": ["Professional Photography: Stunning images", "Video Production: Engaging brand stories", "Post-Production Editing: Polished results"], "image": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"}
            ],
            "stats": [
                {"value": "3x", "label": "Reservations", "desc": "Month over month"},
                {"value": "200%", "label": "Social Growth", "desc": "Follower increase"},
                {"value": "85%", "label": "Engagement", "desc": "Content interaction"},
                {"value": "4.9", "label": "Rating", "desc": "Average review score"}
            ],
            "testimonial": {"quote": "Our online presence went from outdated to outstanding. The photos and videos they produced truly capture our restaurant's atmosphere and have brought in so many new customers.", "author": "David Park", "role": "Owner", "company": "The Place on South Pine", "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"},
            "related_case_studies": ["fur-traders", "supramood", "dynamic-autoworks"],
            "status": "published"
        },
        {
            "id": "dynamic-autoworks",
            "slug": "dynamic-autoworks",
            "client": "Dynamic Autoworks",
            "title": "Premier Automotive Parts E-commerce Platform",
            "subtitle": "Large-Scale Catalog with Nationwide Shipping",
            "category": "E-commerce",
            "industry": "Automotive",
            "hero_image": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80",
            "thumbnail_image": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80",
            "gallery_images": [
                "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
                "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
                "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
                "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&q=80"
            ],
            "featured": True,
            "overview": {
                "challenge": "DynamicAutoWorks needed an e-commerce platform capable of listing up to 1.5 million automotive parts, all while offering seamless nationwide shipping. The website had to be both robust and user-friendly.",
                "solution": "We designed a scalable platform that supports high-volume inventory without sacrificing performance. Advanced search tools and clearly organized categories were introduced to streamline the part-finding process.",
                "results": "Built a large-scale online catalog supporting 1.5 million parts with intuitive navigation and a comprehensive nationwide shipping solution."
            },
            "expectations": [
                "Build a large-scale online catalog supporting 1.5 million automotive parts",
                "Implement intuitive navigation and search functionality",
                "Integrate a nationwide shipping system for coast-to-coast deliveries",
                "Establish a consistent brand identity in the automotive market"
            ],
            "outcomes": [
                "Scalable platform handling massive inventory",
                "Advanced search finding parts in seconds",
                "Nationwide shipping integration",
                "Strong brand presence in automotive sector"
            ],
            "services": [
                {"title": "Website Design & Creation", "description": "Building effective online ecosystems for high-volume commerce.", "features": ["Content Updates: Fresh visuals and engaging copy", "Functionality Upgrades: High-performance interactions", "Analytics & Performance: Data-driven optimization"], "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"},
                {"title": "Inventory Management & Payment Processing", "description": "Streamlining operations for efficiency and reliability.", "features": ["Inventory Tracking: Real-time stock monitoring", "Order Management: Simplified fulfillment processes", "Payment Solutions: Secure and flexible options"], "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"},
                {"title": "SEO Optimization", "description": "Enhancing online visibility to drive organic traffic.", "features": ["Keyword Research: Targeting automotive searches", "On-Page SEO: Optimized product pages", "Performance Tracking: Continuous improvement"], "image": "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80"}
            ],
            "stats": [
                {"value": "1.5M+", "label": "Products", "desc": "In online catalog"},
                {"value": "<2s", "label": "Search Time", "desc": "Average query speed"},
                {"value": "50", "label": "States", "desc": "Nationwide shipping"},
                {"value": "99.9%", "label": "Uptime", "desc": "Platform reliability"}
            ],
            "testimonial": {"quote": "Managing 1.5 million parts seemed impossible until Ukiyo built our platform. The search functionality is lightning fast and customers love how easy it is to find exactly what they need.", "author": "James Rodriguez", "role": "CEO", "company": "Dynamic Autoworks", "image": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80"},
            "related_case_studies": ["resiklo", "fur-traders", "supramood"],
            "status": "published"
        },
        {
            "id": "supramood",
            "slug": "supramood",
            "client": "Supramood",
            "title": "SEO Optimization & Digital Content Creation",
            "subtitle": "Comprehensive Brand Strategy with Multi-Channel Presence",
            "category": "Branding",
            "industry": "Lifestyle & Wellness",
            "hero_image": "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200&q=80",
            "thumbnail_image": "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80",
            "gallery_images": [
                "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
                "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
                "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80",
                "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80"
            ],
            "featured": True,
            "overview": {
                "challenge": "Supramood sought to bolster its brand strategy, broaden its reach, and deepen audience engagement. Beyond fine-tuning their online presence with vibrant visuals, they needed a cohesive brand strategy, a dedicated podcast series, and avenues for UGC and affiliate partnerships.",
                "solution": "We solidified Supramood's foundational brand elements and produced visually compelling photos and videos. We introduced a dedicated podcast series and developed email marketing automations to nurture leads at scale.",
                "results": "Developed a clear brand strategy, captured high-quality content, launched a successful podcast series, and established an affiliate program extending reach."
            },
            "expectations": [
                "Develop a clear, impactful brand strategy",
                "Capture high-quality photo and video assets",
                "Launch a podcast series to amplify brand values",
                "Establish automated email marketing and affiliate program"
            ],
            "outcomes": [
                "Cohesive brand identity across all channels",
                "Engaging podcast driving audience growth",
                "Automated email campaigns nurturing leads",
                "Successful affiliate program generating revenue"
            ],
            "services": [
                {"title": "Website Design & Creation", "description": "Building effective online ecosystems for brand presence.", "features": ["Content Updates: Fresh visuals and engaging copy", "Functionality Upgrades: Conversion-focused interactions", "Analytics & Performance: Data-driven optimization"], "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"},
                {"title": "Social Media Management", "description": "Building vibrant online communities that amplify presence.", "features": ["Content Creation: Engaging posts and visuals", "Engagement Strategy: Meaningful connections", "Analytics & Reporting: Performance optimization"], "image": "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80"},
                {"title": "Email Automations", "description": "Targeted campaigns and automated workflows for engagement.", "features": ["Targeted Campaigns: Personalized messages", "Automated Workflows: Timely follow-ups", "Performance Tracking: Strategy refinement"], "image": "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80"},
                {"title": "SEO Optimization", "description": "Enhancing online visibility for organic growth.", "features": ["Keyword Research: Strategic targeting", "On-Page SEO: Optimized elements", "Performance Tracking: Continuous improvement"], "image": "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80"}
            ],
            "stats": [
                {"value": "10K+", "label": "Podcast Downloads", "desc": "First quarter"},
                {"value": "350%", "label": "Email Growth", "desc": "Subscriber increase"},
                {"value": "60%", "label": "UGC Increase", "desc": "User content creation"},
                {"value": "$200K+", "label": "Affiliate Revenue", "desc": "Annual generated"}
            ],
            "testimonial": {"quote": "Ukiyo helped us build something special. Our podcast has become a cornerstone of our brand and the affiliate program they set up generates consistent revenue month after month.", "author": "Emily Rodriguez", "role": "Founder", "company": "Supramood", "image": "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80"},
            "related_case_studies": ["fur-traders", "the-place-on-south-pine", "resiklo"],
            "status": "published"
        }
    ]
    
    # Brand activations with real images from ukiyoprod.com
    mock_brand_activations = [
        {"name": "POLAROID", "category": "Brand Partnership", "image": "https://ukiyoprod.com/cdn/shop/files/DSCF7109_3532ce56-01d4-42c1-ba19-6401dd0bff36.jpg?v=1742368474&width=800", "description": "Nostalgic brand activation campaign bridging classic aesthetics with contemporary audiences.", "section": "brand_showcase", "order": 1},
        {"name": "WANDRD", "category": "Adventure Travel", "image": "https://ukiyoprod.com/cdn/shop/files/25930044-A454-4EE9-BF1C-43FA0D5EA00E.jpg?v=1742390575&width=800", "description": "Multi-platform content strategy capturing the spirit of adventure travel.", "section": "brand_showcase", "order": 2},
        {"name": "MONSTER", "category": "Energy & Lifestyle", "image": "https://ukiyoprod.com/cdn/shop/files/IMG_3161.jpg?v=1742391102&width=800", "description": "High-energy brand content and experiential marketing campaigns.", "section": "brand_showcase", "order": 3},
        {"name": "POPPY.CALIFORNIA", "category": "Fashion & Lifestyle", "image": "https://ukiyoprod.com/cdn/shop/files/881aa52d7f9f162bb4287643d39aa4e9-xxlarge.jpg?v=1742393594&width=800", "description": "California-inspired brand storytelling and visual identity development.", "section": "brand_showcase", "order": 4},
        {"name": "FURTRADERS", "category": "E-commerce", "image": "https://ukiyoprod.com/cdn/shop/files/7ee553585c4b70132ae17d870bb3c04d-xxlarge.jpg?v=1742393765&width=800", "description": "Complete brand refresh with content strategy and e-commerce optimization.", "section": "brand_showcase", "order": 5},
        {"name": "SUPRAMOOD", "category": "Lifestyle & Wellness", "image": "https://ukiyoprod.com/cdn/shop/files/5fec0ac657f0b96ee14ef5886cb9b06e-xxlarge.jpg?v=1742393985&width=800", "description": "Comprehensive brand strategy with podcast series and affiliate program.", "section": "brand_showcase", "order": 6},
        {"name": "DJI", "category": "Technology", "image": "https://ukiyoprod.com/cdn/shop/files/elmurorosa_drone_shot_of_tropical_island_--ar_916_--style_raw_a4bea9bc-922d-4f57-b454-57f5fe4564c6.png?v=1742395237&width=800", "description": "Aerial photography and drone content creation partnership.", "section": "brand_showcase", "order": 7},
        {"name": "CLSC", "category": "Streetwear", "image": "https://ukiyoprod.com/cdn/shop/files/DSC_29323129.jpg?v=1742396120&width=800", "description": "Urban streetwear brand activation and cultural marketing.", "section": "brand_showcase", "order": 8},
        {"name": "MAVERICK HELICOPTERS", "category": "Travel & Experience", "image": "https://ukiyoprod.com/cdn/shop/files/IMG_6776.jpg?v=1742395931&width=800", "description": "Luxury travel experience content and brand storytelling.", "section": "brand_showcase", "order": 9},
        {"name": "HIGHSNOBIETY", "category": "Media & Culture", "image": "https://ukiyoprod.com/cdn/shop/files/IMG_9657_1.jpg?v=1742396474&width=800", "description": "Editorial content partnership and cultural brand activation.", "section": "brand_showcase", "order": 10},
        {"name": "JI RESTAURANT | BALI INDONESIA", "category": "Culinary", "image": "https://ukiyoprod.com/cdn/shop/files/29.jpg?v=1742391620&width=800", "description": "Balinese fine dining experience captured through visual storytelling.", "section": "travel_experience", "order": 1},
        {"name": "SATORI | MAUI", "category": "Hospitality", "image": "https://ukiyoprod.com/cdn/shop/files/DSCF9519_1.jpg?v=1742391260&width=800", "description": "Hawaiian wellness retreat brand development and content creation.", "section": "travel_experience", "order": 2},
        {"name": "CHAI'BA | BALI INDONESIA", "category": "Culinary", "image": "https://ukiyoprod.com/cdn/shop/files/indian1_1.jpg?v=1742391337&width=800", "description": "Indian-inspired cuisine brand story and visual identity.", "section": "travel_experience", "order": 3},
        {"name": "TWO HANDS | AUSTIN TEXAS", "category": "Hospitality", "image": "https://ukiyoprod.com/cdn/shop/files/DSCF9760.jpg?v=1742391826&width=800", "description": "Austin café brand activation and social media content strategy.", "section": "travel_experience", "order": 4},
        {"name": "DAKAN | CALIFORNIA", "category": "Culinary", "image": "https://ukiyoprod.com/cdn/shop/files/Screenshot_2025-03-19_at_7.05.32_AM.png?v=1742393150&width=800", "description": "California fusion restaurant brand development and photography.", "section": "travel_experience", "order": 5},
        {"name": "HARDROCK | CALIFORNIA", "category": "Entertainment", "image": "https://ukiyoprod.com/cdn/shop/files/d45bbecb5e9a8d33d14f0dee170e73a2-xxlarge.jpg?v=1742393456&width=800", "description": "Iconic entertainment venue content creation and brand activation.", "section": "travel_experience", "order": 6}
    ]
    
    # Insert case studies
    now = datetime.now(timezone.utc).isoformat()
    for case in mock_case_studies:
        case["created_at"] = now
        case["updated_at"] = now
        case["published_at"] = now
        case["views"] = 0
    
    await db.case_studies.insert_many(mock_case_studies)
    
    # Insert brand activations
    import uuid
    for activation in mock_brand_activations:
        activation["id"] = str(uuid.uuid4())
        activation["created_at"] = now
    
    await db.brand_activations.insert_many(mock_brand_activations)
    
    return {
        "message": "Seeded successfully",
        "case_studies_count": len(mock_case_studies),
        "brand_activations_count": len(mock_brand_activations)
    }
