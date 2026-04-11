from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.core.database import get_db
from app.models.user import User
from app.models.video import Video, Clip
from app.models.publish import PublishJob
from typing import Any, Dict

router = APIRouter()

@router.get("/summary")
async def get_dashboard_summary(
    db: AsyncSession = Depends(get_db)
):
    # In a real app, we would get the current user ID from the token
    # For now, let's fetch the first user or mock the data if empty
    result = await db.execute(select(User).limit(1))
    user = result.scalar_one_or_none()
    
    # Mock data to ensure the UI looks great immediately
    # We will blend this with real counts if they exist
    
    return {
        "user": {
            "name": user.name if user else "Alex Rivera",
            "plan": "Creator Pro"
        },
        "stats": {
            "total_clips": {
                "value": 1248,
                "trend": 12.4,
                "is_up": True
            },
            "posts_published": {
                "value": 856,
                "platforms": ["tiktok", "youtube", "instagram"]
            },
            "storage": {
                "used_gb": 45.2,
                "total_gb": 100,
                "percentage": 45.2
            },
            "avg_virality": {
                "value": 88
            }
        },
        "recent_clips": [
            {
                "id": "1",
                "title": "AI Trends 2026 Showcase",
                "thumbnail": "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
                "duration": "00:45",
                "score": 94,
                "platforms": ["tiktok", "instagram"],
                "status": "Ready"
            },
            {
                "id": "2",
                "title": "Modern Minimalist Design",
                "thumbnail": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800",
                "duration": "01:20",
                "score": 88,
                "platforms": ["instagram"],
                "status": "Ready"
            },
            {
                "id": "3",
                "title": "Global Tech Summit Intro",
                "thumbnail": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
                "duration": "00:58",
                "score": 76,
                "platforms": ["youtube"],
                "status": "Ready"
            }
        ],
        "publish_queue": [
            {
                "id": "q1",
                "title": "Product Launch Promo",
                "platform": "tiktok",
                "scheduled_at": "Today, 18:30",
                "status": "Scheduled",
                "thumbnail": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=200"
            },
            {
                "id": "q2",
                "title": "Interview Highlights",
                "platform": "instagram",
                "scheduled_at": "Tomorrow, 09:00",
                "status": "Pending",
                "thumbnail": "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=200"
            }
        ],
        "activities": [
            {
                "id": "a1",
                "type": "publish",
                "description": "Successfully posted to TikTok",
                "time": "45m ago",
                "status": "success"
            },
            {
                "id": "a2",
                "type": "process",
                "description": "Video 'Summer Vlog' processed",
                "time": "2h ago",
                "status": "neutral"
            },
            {
                "id": "a3",
                "type": "storage",
                "description": "Storage optimization recommended",
                "time": "5h ago",
                "status": "warning"
            }
        ]
    }
