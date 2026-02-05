# Pydantic models for the CMS
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone
import uuid

def generate_uuid():
    return str(uuid.uuid4())

def utc_now():
    return datetime.now(timezone.utc)

# ================== USER / AUTH MODELS ==================
class UserBase(BaseModel):
    email: EmailStr
    name: str
    role: str = "editor"  # admin, editor, viewer

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(UserBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    created_at: datetime = Field(default_factory=utc_now)
    is_active: bool = True

class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    role: str
    is_active: bool

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# ================== BLOG MODELS ==================
class BlogPostBase(BaseModel):
    title: str
    slug: str
    excerpt: str = ""
    content: str = ""
    featured_image: Optional[str] = None
    category: str = "general"
    tags: List[str] = []
    # SEO Fields
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    meta_keywords: List[str] = []
    og_image: Optional[str] = None
    # Publishing
    status: str = "draft"  # draft, published, scheduled
    scheduled_at: Optional[datetime] = None

class BlogPostCreate(BlogPostBase):
    pass

class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    slug: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    featured_image: Optional[str] = None
    category: Optional[str] = None
    tags: Optional[List[str]] = None
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    meta_keywords: Optional[List[str]] = None
    og_image: Optional[str] = None
    status: Optional[str] = None
    scheduled_at: Optional[datetime] = None

class BlogPost(BlogPostBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    author_id: str = ""
    author_name: str = ""
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)
    published_at: Optional[datetime] = None
    views: int = 0

# ================== CATEGORY MODELS ==================
class CategoryBase(BaseModel):
    name: str
    slug: str
    description: str = ""

class CategoryCreate(CategoryBase):
    pass

class Category(CategoryBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    post_count: int = 0

# ================== SEO / PAGE META MODELS ==================
class PageSEOBase(BaseModel):
    page_slug: str  # home, about, services, contact, etc.
    meta_title: str = ""
    meta_description: str = ""
    meta_keywords: List[str] = []
    og_title: Optional[str] = None
    og_description: Optional[str] = None
    og_image: Optional[str] = None
    canonical_url: Optional[str] = None
    robots: str = "index, follow"
    structured_data: Optional[str] = None  # JSON-LD

class PageSEOCreate(PageSEOBase):
    pass

class PageSEOUpdate(BaseModel):
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    meta_keywords: Optional[List[str]] = None
    og_title: Optional[str] = None
    og_description: Optional[str] = None
    og_image: Optional[str] = None
    canonical_url: Optional[str] = None
    robots: Optional[str] = None
    structured_data: Optional[str] = None

class PageSEO(PageSEOBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    updated_at: datetime = Field(default_factory=utc_now)

# ================== MEDIA MODELS ==================
class MediaBase(BaseModel):
    filename: str
    original_name: str
    file_type: str  # image, video, document
    mime_type: str
    size: int
    url: str
    alt_text: str = ""

class MediaCreate(BaseModel):
    original_name: str
    file_type: str
    mime_type: str
    size: int
    alt_text: str = ""

class Media(MediaBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    uploaded_by: str = ""
    uploaded_at: datetime = Field(default_factory=utc_now)

# ================== ANALYTICS MODELS ==================
class PageView(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    page_path: str
    page_title: str = ""
    referrer: Optional[str] = None
    user_agent: Optional[str] = None
    ip_hash: Optional[str] = None  # Hashed for privacy
    country: Optional[str] = None
    device_type: str = "desktop"  # desktop, mobile, tablet
    browser: Optional[str] = None
    timestamp: datetime = Field(default_factory=utc_now)

class AnalyticsSummary(BaseModel):
    total_views: int
    unique_visitors: int
    top_pages: List[dict]
    views_by_day: List[dict]
    referrer_stats: List[dict]
    device_stats: dict
    browser_stats: dict

# ================== SITE SETTINGS MODELS ==================
class SiteSettings(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = "site_settings"
    site_name: str = "Ukiyo Productions"
    site_tagline: str = ""
    logo_url: Optional[str] = None
    favicon_url: Optional[str] = None
    contact_email: str = "hello.ukiyoprod@gmail.com"
    phone: str = ""
    address: str = ""
    social_links: dict = {}  # {instagram: "", twitter: "", linkedin: ""}
    google_analytics_id: Optional[str] = None
    updated_at: datetime = Field(default_factory=utc_now)

class SiteSettingsUpdate(BaseModel):
    site_name: Optional[str] = None
    site_tagline: Optional[str] = None
    logo_url: Optional[str] = None
    favicon_url: Optional[str] = None
    contact_email: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    social_links: Optional[dict] = None
    google_analytics_id: Optional[str] = None

# ================== CASE STUDY MODELS ==================
class CaseStudyServiceItem(BaseModel):
    title: str
    description: str = ""
    features: List[str] = []
    image: Optional[str] = None

class CaseStudyStatItem(BaseModel):
    value: str
    label: str
    desc: str = ""

class CaseStudyTestimonial(BaseModel):
    quote: str
    author: str
    role: str = ""
    company: str = ""
    image: Optional[str] = None

class CaseStudyOverview(BaseModel):
    challenge: str = ""
    solution: str = ""
    results: str = ""

class CaseStudyBase(BaseModel):
    client: str
    title: str
    slug: str
    subtitle: str = ""
    category: str = ""
    industry: str = ""
    hero_image: Optional[str] = None
    thumbnail_image: Optional[str] = None
    gallery_images: List[str] = []
    featured: bool = False
    overview: Optional[CaseStudyOverview] = None
    expectations: List[str] = []
    outcomes: List[str] = []
    services: List[CaseStudyServiceItem] = []
    stats: List[CaseStudyStatItem] = []
    testimonial: Optional[CaseStudyTestimonial] = None
    related_case_studies: List[str] = []
    status: str = "draft"  # draft, published

class CaseStudyCreate(CaseStudyBase):
    pass

class CaseStudyUpdate(BaseModel):
    client: Optional[str] = None
    title: Optional[str] = None
    slug: Optional[str] = None
    subtitle: Optional[str] = None
    category: Optional[str] = None
    industry: Optional[str] = None
    hero_image: Optional[str] = None
    thumbnail_image: Optional[str] = None
    gallery_images: Optional[List[str]] = None
    featured: Optional[bool] = None
    overview: Optional[CaseStudyOverview] = None
    expectations: Optional[List[str]] = None
    outcomes: Optional[List[str]] = None
    services: Optional[List[CaseStudyServiceItem]] = None
    stats: Optional[List[CaseStudyStatItem]] = None
    testimonial: Optional[CaseStudyTestimonial] = None
    related_case_studies: Optional[List[str]] = None
    status: Optional[str] = None

class CaseStudy(CaseStudyBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)
    published_at: Optional[datetime] = None
    views: int = 0

# ================== BRAND ACTIVATION MODELS ==================
class BrandActivationBase(BaseModel):
    name: str
    category: str = ""
    image: Optional[str] = None
    images: List[str] = []  # Multiple images for gallery
    description: str = ""
    section: str = "brand_showcase"  # brand_showcase or travel_experience
    order: int = 0

class BrandActivationCreate(BrandActivationBase):
    pass

class BrandActivationUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    image: Optional[str] = None
    images: Optional[List[str]] = None
    description: Optional[str] = None
    section: Optional[str] = None
    order: Optional[int] = None

class BrandActivation(BrandActivationBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    created_at: datetime = Field(default_factory=utc_now)


# ================== PAGE CONTENT MODELS ==================
class SectionField(BaseModel):
    """Individual editable field within a section"""
    id: str
    type: str  # text, textarea, image, link, number, color, list
    label: str
    value: Optional[str] = None
    placeholder: Optional[str] = None
    options: Optional[dict] = None  # For additional field config

class PageSection(BaseModel):
    """A section within a page"""
    id: str
    type: str  # hero, stats, testimonials, cta, etc.
    name: str
    enabled: bool = True
    order: int = 0
    fields: List[SectionField] = []
    styles: Optional[dict] = None  # Custom styling options

class PageContentBase(BaseModel):
    """Page content model"""
    page_id: str  # home, about, contact, services, gallery, etc.
    page_name: str
    slug: str
    sections: List[PageSection] = []
    seo: Optional[dict] = None  # meta title, description, og image
    status: str = "published"  # draft, published
    
class PageContentCreate(PageContentBase):
    pass

class PageContentUpdate(BaseModel):
    page_name: Optional[str] = None
    slug: Optional[str] = None
    sections: Optional[List[PageSection]] = None
    seo: Optional[dict] = None
    status: Optional[str] = None

class PageContent(PageContentBase):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)
    published_at: Optional[datetime] = None
    version: int = 1

class PageContentHistory(BaseModel):
    """Track page content versions for undo/redo"""
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=generate_uuid)
    page_id: str
    content: dict
    version: int
    created_at: datetime = Field(default_factory=utc_now)
    created_by: str = ""
