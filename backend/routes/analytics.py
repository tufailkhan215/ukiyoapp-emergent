# Analytics tracking and reporting routes
from fastapi import APIRouter, HTTPException, Depends, Request
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime, timezone, timedelta
from typing import Optional
from collections import defaultdict

from models.schemas import PageView, AnalyticsSummary
from utils.auth import get_current_user, hash_ip

router = APIRouter(prefix="/analytics", tags=["Analytics"])

db: AsyncIOMotorDatabase = None

def init_db(database: AsyncIOMotorDatabase):
    global db
    db = database

def parse_user_agent(ua: str) -> dict:
    """Simple user agent parsing."""
    ua_lower = ua.lower() if ua else ""
    
    # Device type
    if "mobile" in ua_lower or "android" in ua_lower or "iphone" in ua_lower:
        device = "mobile"
    elif "tablet" in ua_lower or "ipad" in ua_lower:
        device = "tablet"
    else:
        device = "desktop"
    
    # Browser
    if "chrome" in ua_lower and "edg" not in ua_lower:
        browser = "Chrome"
    elif "firefox" in ua_lower:
        browser = "Firefox"
    elif "safari" in ua_lower and "chrome" not in ua_lower:
        browser = "Safari"
    elif "edg" in ua_lower:
        browser = "Edge"
    else:
        browser = "Other"
    
    return {"device": device, "browser": browser}

@router.post("/track")
async def track_page_view(request: Request):
    """Track a page view (called from frontend)."""
    data = await request.json()
    
    # Get client info
    client_ip = request.client.host if request.client else "unknown"
    user_agent = request.headers.get("user-agent", "")
    referrer = request.headers.get("referer", data.get("referrer", ""))
    
    ua_info = parse_user_agent(user_agent)
    
    page_view = PageView(
        page_path=data.get("path", "/"),
        page_title=data.get("title", ""),
        referrer=referrer,
        user_agent=user_agent,
        ip_hash=hash_ip(client_ip),
        device_type=ua_info["device"],
        browser=ua_info["browser"]
    )
    
    view_dict = page_view.model_dump()
    view_dict["timestamp"] = view_dict["timestamp"].isoformat()
    
    await db.page_views.insert_one(view_dict)
    
    return {"status": "tracked"}

@router.get("/summary", response_model=AnalyticsSummary)
async def get_analytics_summary(
    days: int = 30,
    current_user: dict = Depends(get_current_user)
):
    """Get analytics summary for the dashboard."""
    start_date = datetime.now(timezone.utc) - timedelta(days=days)
    start_date_str = start_date.isoformat()
    
    # Get all views in date range
    views = await db.page_views.find(
        {"timestamp": {"$gte": start_date_str}},
        {"_id": 0}
    ).to_list(100000)
    
    # Calculate metrics
    total_views = len(views)
    unique_visitors = len(set(v.get("ip_hash", "") for v in views))
    
    # Top pages
    page_counts = defaultdict(int)
    for v in views:
        page_counts[v.get("page_path", "/")] += 1
    top_pages = sorted(
        [{"path": k, "views": v} for k, v in page_counts.items()],
        key=lambda x: x["views"],
        reverse=True
    )[:10]
    
    # Views by day
    day_counts = defaultdict(int)
    for v in views:
        ts = v.get("timestamp", "")
        if ts:
            day = ts[:10]  # YYYY-MM-DD
            day_counts[day] += 1
    views_by_day = sorted(
        [{"date": k, "views": v} for k, v in day_counts.items()],
        key=lambda x: x["date"]
    )
    
    # Referrer stats
    ref_counts = defaultdict(int)
    for v in views:
        ref = v.get("referrer", "Direct")
        if not ref:
            ref = "Direct"
        elif "google" in ref.lower():
            ref = "Google"
        elif "facebook" in ref.lower() or "fb" in ref.lower():
            ref = "Facebook"
        elif "twitter" in ref.lower() or "x.com" in ref.lower():
            ref = "Twitter/X"
        elif "instagram" in ref.lower():
            ref = "Instagram"
        elif "linkedin" in ref.lower():
            ref = "LinkedIn"
        else:
            # Extract domain
            try:
                from urllib.parse import urlparse
                ref = urlparse(ref).netloc or "Other"
            except:
                ref = "Other"
        ref_counts[ref] += 1
    referrer_stats = sorted(
        [{"source": k, "count": v} for k, v in ref_counts.items()],
        key=lambda x: x["count"],
        reverse=True
    )[:10]
    
    # Device stats
    device_counts = defaultdict(int)
    for v in views:
        device_counts[v.get("device_type", "desktop")] += 1
    device_stats = dict(device_counts)
    
    # Browser stats
    browser_counts = defaultdict(int)
    for v in views:
        browser_counts[v.get("browser", "Other")] += 1
    browser_stats = dict(browser_counts)
    
    return AnalyticsSummary(
        total_views=total_views,
        unique_visitors=unique_visitors,
        top_pages=top_pages,
        views_by_day=views_by_day,
        referrer_stats=referrer_stats,
        device_stats=device_stats,
        browser_stats=browser_stats
    )

@router.get("/realtime")
async def get_realtime_stats(current_user: dict = Depends(get_current_user)):
    """Get real-time stats (last 30 minutes)."""
    thirty_mins_ago = (datetime.now(timezone.utc) - timedelta(minutes=30)).isoformat()
    
    views = await db.page_views.find(
        {"timestamp": {"$gte": thirty_mins_ago}},
        {"_id": 0}
    ).to_list(10000)
    
    active_users = len(set(v.get("ip_hash", "") for v in views))
    
    # Current pages being viewed
    page_counts = defaultdict(int)
    for v in views:
        page_counts[v.get("page_path", "/")] += 1
    active_pages = sorted(
        [{"path": k, "viewers": v} for k, v in page_counts.items()],
        key=lambda x: x["viewers"],
        reverse=True
    )[:5]
    
    return {
        "active_users": active_users,
        "active_pages": active_pages,
        "views_last_30_min": len(views)
    }

@router.delete("/clear")
async def clear_old_analytics(
    days_to_keep: int = 90,
    current_user: dict = Depends(get_current_user)
):
    """Clear analytics data older than specified days."""
    cutoff = (datetime.now(timezone.utc) - timedelta(days=days_to_keep)).isoformat()
    
    result = await db.page_views.delete_many({"timestamp": {"$lt": cutoff}})
    
    return {"message": f"Deleted {result.deleted_count} old page views"}
