from fastapi import FastAPI, APIRouter
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path

# Load environment
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI(
    title="Ukiyo Productions CMS API",
    description="Content Management System for Ukiyo Productions website",
    version="1.0.0"
)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Import and initialize route modules
from routes import auth, blog, seo, media, analytics, digital_products, case_studies, pages

# Initialize database in route modules
auth.init_db(db)
blog.init_db(db)
seo.init_db(db)
media.init_db(db)
analytics.init_db(db)
digital_products.init_db(db)
case_studies.init_db(db)

# Include all routers
api_router.include_router(auth.router)
api_router.include_router(blog.router)
api_router.include_router(seo.router)
api_router.include_router(media.router)
api_router.include_router(analytics.router)
api_router.include_router(digital_products.router)
api_router.include_router(case_studies.router)
api_router.include_router(pages.router)

# Health check endpoint
@api_router.get("/")
async def root():
    return {"message": "Ukiyo CMS API", "status": "healthy"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "database": "connected"}

# Include the router in the main app
app.include_router(api_router)

# Serve uploaded files
UPLOAD_DIR = ROOT_DIR / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

@app.get("/api/media/files/{filename}")
async def serve_media_file(filename: str):
    file_path = UPLOAD_DIR / filename
    if not file_path.exists():
        return {"error": "File not found"}
    return FileResponse(file_path)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    logger.info("Starting Ukiyo CMS API...")
    
    # Create indexes for better query performance
    await db.blog_posts.create_index("slug", unique=True)
    await db.blog_posts.create_index("status")
    await db.blog_posts.create_index("category")
    await db.blog_posts.create_index("created_at")
    await db.users.create_index("email", unique=True)
    await db.page_seo.create_index("page_slug", unique=True)
    await db.page_views.create_index("timestamp")
    await db.page_views.create_index("page_path")
    await db.categories.create_index("slug", unique=True)
    
    # Digital products indexes
    await db.digital_products.create_index([("tenant_id", 1), ("slug", 1)], unique=True)
    await db.digital_products.create_index([("tenant_id", 1), ("category", 1)])
    await db.digital_assets.create_index([("tenant_id", 1), ("product_id", 1)])
    await db.digital_assets.create_index([("storage_key", 1)])
    await db.entitlements.create_index([("tenant_id", 1), ("order_id", 1)])
    await db.entitlements.create_index([("tenant_id", 1), ("customer_email", 1)])
    await db.download_logs.create_index([("tenant_id", 1), ("product_id", 1)])
    await db.download_logs.create_index("requested_at")
    await db.jobs.create_index([("status", 1), ("priority", -1), ("created_at", 1)])
    
    # Case studies indexes
    await db.case_studies.create_index("slug", unique=True)
    await db.case_studies.create_index("status")
    await db.case_studies.create_index("category")
    await db.case_studies.create_index("featured")
    await db.brand_activations.create_index("section")
    await db.brand_activations.create_index("order")
    
    logger.info("Database indexes created")
    
    # Start job queue worker in background
    from services.jobs import get_job_queue, set_db_for_handlers
    import asyncio
    set_db_for_handlers(db)
    job_queue = get_job_queue(db)
    asyncio.create_task(job_queue.start_worker(poll_interval=2.0))
    logger.info("Job queue worker started")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
    logger.info("Database connection closed")
