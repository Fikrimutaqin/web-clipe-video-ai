from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
import random

router = APIRouter()

@router.get("/{job_id}/clips")
async def get_job_clips(job_id: str, db: AsyncSession = Depends(get_db)):
    # Mock results for the frontend
    return {
        "job_id": job_id,
        "clip_count": 5,
        "clips": [
            {
                "id": "c1",
                "title": "Why AI is Changing Everything",
                "thumbnail": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
                "duration": "00:45",
                "start_time": "02:15",
                "end_time": "03:00",
                "score": 98,
                "score_color": "green",
                "caption": "Artificial intelligence isn't just a tool; it's a paradigm shift in how we process information and create value. Most people think it's about automation, but it's really about augmenting human potential...",
                "platform_recommendation": "Shorts"
            },
            {
                "id": "c2",
                "title": "The Future of Jobs",
                "thumbnail": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
                "duration": "00:30",
                "start_time": "05:10",
                "end_time": "05:40",
                "score": 85,
                "score_color": "green",
                "caption": "Will AI take our jobs? The answer is more complex than a simple yes or no. We're looking at a complete restructuring of the labor market.",
                "platform_recommendation": "TikTok"
            },
            {
                "id": "c3",
                "title": "Ethical AI Dilemmas",
                "thumbnail": "https://images.unsplash.com/photo-1507146482234-59039de3f094?auto=format&fit=crop&q=80&w=800",
                "duration": "01:00",
                "start_time": "10:20",
                "end_time": "11:20",
                "score": 62,
                "score_color": "orange",
                "caption": "How do we bake ethics into algorithms? As we move closer to AGI, this question becomes the most important challenge of our generation.",
                "platform_recommendation": "Reels"
            }
        ]
    }
