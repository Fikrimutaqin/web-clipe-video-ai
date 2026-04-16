from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
import uuid
import asyncio
import os
import subprocess
import json

router = APIRouter()

@router.post("/analyze")
async def analyze_video(
    file: UploadFile = File(None),
    youtube_url: str = Form(None),
    mode: str = Form("quick"),
    db: AsyncSession = Depends(get_db)
):
    if not file and not youtube_url:
        raise HTTPException(status_code=400, detail="Either file or YouTube URL must be provided")
    
    # Generate a unique job ID
    job_id = str(uuid.uuid4())
    
    # In a real app, we would start a Celery worker here
    # For now, we return the job_id. The WebSocket will handle simulated updates.
    
    return {
        "job_id": job_id,
        "message": f"Analysis started in {mode} mode",
        "status": "pending"
    }

@router.get("/resolve")
async def resolve_video(url: str):
    try:
        # Panggil subprocess yt-dlp untuk ekstrak raw url tanpa ngedownload 5GB
        # --print "id,title,duration,url" untuk best mp4 format video
        cmd = [
            "yt-dlp",
            "-f", "best",
            "--print", "%(id)s\\n%(title)s\\n%(duration)s\\n%(url)s",
            "--no-warnings",
            url
        ]
        
        output = subprocess.check_output(cmd, text=True).strip().split('\\n')
        
        if len(output) >= 4:
            return {
                "id": output[0],
                "title": output[1],
                "duration": output[2],
                "stream_url": output[3]
            }
        return {"error": "Failed to parse yt-dlp output"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/captions")
async def get_youtube_captions(url: str):
    import requests
    try:
        # Get subtitle URL from yt-dlp dump-json
        cmd = [
            "yt-dlp",
            "--dump-json",
            "--no-warnings",
            url
        ]
        
        output = subprocess.check_output(cmd, text=True).strip()
        data = json.loads(output)
        
        # We prefer auto-generated captions for json3 format
        auto_subs = data.get('automatic_captions', {})
        target_lang = 'id' if 'id' in auto_subs else 'en'
        
        if target_lang in auto_subs:
            for fmt in auto_subs[target_lang]:
                if fmt['ext'] == 'json3':
                    # Download the json3
                    res = requests.get(fmt['url'])
                    sub_data = res.json()
                    
                    # Transform json3 to our frontend Caption[] format
                    captions = []
                    for event in sub_data.get('events', []):
                        if 'segs' in event and 'tStartMs' in event:
                            start_sec = event['tStartMs'] / 1000.0
                            duration_sec = event.get('dDurationMs', 1000) / 1000.0
                            text = "".join([s.get('utf8', '') for s in event['segs']])
                            if text.strip() and text != '\\n':
                                captions.append({
                                    "id": str(uuid.uuid4()),
                                    "word": text.strip(),
                                    "startSec": start_sec,
                                    "endSec": start_sec + duration_sec
                                })
                    
                    if captions:
                        return {"captions": captions}
        
        # Fallback if no json3 subtitles found
        return {"captions": [{"id": "1", "word": "No automatic captions found on this video.", "startSec": 0, "endSec": 5}]}
        
    except Exception as e:
        print(f"Error fetching captions: {e}")
        raise HTTPException(status_code=400, detail=str(e))
