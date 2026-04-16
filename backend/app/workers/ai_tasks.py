import os
import shutil
import json
import subprocess
import uuid
import uuid as uuid_pkg
import logging
from celery import Celery
import redis

# Define App Components (Mock imports assume existing structure)
from app.services.ai.whisper import transcribe_audio
from app.services.ai.scene import detect_scenes
from app.services.ai.score import score_scenes
from app.services.video.export import export_clip

logger = logging.getLogger(__name__)

celery_app = Celery("ai_tasks", broker=os.environ.get("CELERY_BROKER_URL", "redis://localhost:6379/0"))
redis_client = redis.Redis.from_url(os.environ.get("REDIS_URL", "redis://localhost:6379/0"))

S3_BUCKET = os.environ.get("S3_BUCKET", "clipai-videos")

def update_job_progress(job_id: str, progress_pct: int, status: str = "processing", error: str = None, clip_ids=None):
    payload = {
        "progress_pct": progress_pct,
        "status": status,
    }
    if error:
        payload["error"] = error
    if clip_ids:
        payload["clip_ids"] = clip_ids
        
    # Publish to Redis explicitly for real-time WebSockets
    redis_client.publish(f"job:{job_id}:progress", json.dumps(payload))
    
    # In a full ORM, update AIJob DB record here:
    # db.query(AIJob).filter_by(id=job_id).update(payload)
    # db.commit()

@celery_app.task(bind=True, max_retries=3)
def analyze_video(self, job_id: str, user_id: str, s3_key: str = None):
    work_dir = f"/tmp/{job_id}"
    original_video = os.path.join(work_dir, "original.mp4")
    audio_wav = os.path.join(work_dir, "audio.wav")
    
    try:
        # STEP 1: Download video from S3
        update_job_progress(job_id, 5)
        os.makedirs(work_dir, exist_ok=True)
        # Mocking S3 download if missing config for test (normally boto3 connection)
        if not os.path.exists(original_video):
            # Fallback for testing purely locally without S3 params
            logger.info("S3 Mock: Ensure video is correctly mounted or download implementation is executed here")
            pass

        # Ensure valid file
        if not os.path.exists(original_video):
            raise Exception("Video file not found or failed to download from S3.")

        # STEP 2: Audio extraction
        update_job_progress(job_id, 15)
        subprocess.check_call([
            "ffmpeg", "-y", "-i", original_video, 
            "-vn", "-acodec", "pcm_s16le", "-ar", "16000", audio_wav
        ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        
        # Get total duration
        ffprobe_cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", original_video]
        total_duration = float(subprocess.check_output(ffprobe_cmd).decode('utf-8').strip())

        # STEP 3: Transcription
        update_job_progress(job_id, 40)
        transcript = transcribe_audio(audio_wav)
        
        # STEP 4: Scene detection
        update_job_progress(job_id, 60)
        scenes = detect_scenes(original_video, threshold=27.0)
        
        # STEP 5: Virality scoring
        update_job_progress(job_id, 80)
        scored_scenes = score_scenes(scenes, transcript, audio_wav, total_duration)
        
        # STEP 6: Select top clips
        valid_scenes = [s for s in scored_scenes if s["virality_score"] >= 40 and 15 <= s["duration_sec"] <= 120]
                
        # Merge adjacent scenes (< 2 secs gap)
        merged = []
        if valid_scenes:
            valid_scenes.sort(key=lambda x: x["scene_start_sec"])
            curr = valid_scenes[0]
            for nxt in valid_scenes[1:]:
                if nxt["scene_start_sec"] - curr["scene_end_sec"] < 2.0:
                    curr["scene_end_sec"] = nxt["scene_end_sec"]
                    curr["duration_sec"] = curr["scene_end_sec"] - curr["scene_start_sec"]
                    curr["virality_score"] = max(curr["virality_score"], nxt["virality_score"])
                else:
                    merged.append(curr)
                    curr = nxt
            merged.append(curr)
            
        merged.sort(key=lambda x: x["virality_score"], reverse=True)
        top_clips = merged[:10]
        
        # STEP 7: Export clips
        exported_clip_ids = []
        export_dir = os.path.join(work_dir, "exports")
        
        for clip in top_clips:
            # Running export_clip dynamically (can be converted to a sub-task for further scaling)
            clip_id = str(uuid_pkg.uuid4())
            results = export_clip(original_video, clip["scene_start_sec"], clip["duration_sec"], export_dir, clip_id)
            
            # Simulated S3 Upload
            for fmt_name, path in results.items():
                s3_dest = f"clips/{user_id}/{clip_id}/{os.path.basename(path)}"
                # boto3.client('s3').upload_file(path, S3_BUCKET, s3_dest)
            
            # STEP 8.1: Create Clip records in DB
            # db.add(Clip(id=clip_id, user_id=user_id, job_id=job_id, score=clip["virality_score"], ...))
            # db.commit()
            
            exported_clip_ids.append(clip_id)
            
        # STEP 8.2: Save master results
        update_job_progress(job_id, 100, status="completed", clip_ids=exported_clip_ids)
        
    except Exception as e:
        logger.error(f"Job {job_id} failed: {str(e)}")
        update_job_progress(job_id, 0, status="failed", error=str(e))
        try:
            # Auto-retry with exponental backoff (2, 4, 8 seconds)
            self.retry(exc=e, countdown=2 ** self.request.retries)
        except self.MaxRetriesExceededError:
            pass
    finally:
        # Cleanup
        if os.path.exists(work_dir):
            shutil.rmtree(work_dir, ignore_errors=True)
