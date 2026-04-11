import logging
import asyncio
import sentry_sdk
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from app.core.config import settings
from app.api import (
    auth, videos, clips, templates, publish, 
    storage, billing, dashboard, health, jobs
)
from app import models

# --- Sentry & Logging Configuration ---
if settings.SENTRY_DSN:
    sentry_sdk.init(dsn=settings.SENTRY_DSN, traces_sample_rate=1.0)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# --- Custom Middleware ---
class LoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request, call_next):
        logger.info(f"Request: {request.method} {request.url}")
        response = await call_next(request)
        logger.info(f"Response status: {response.status_code}")
        return response

# --- App Initialization ---
app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# Set all CORS enabled origins
if settings.BACKEND_CORS_ORIGINS:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[str(origin) for origin in settings.BACKEND_CORS_ORIGINS],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

app.add_middleware(LoggingMiddleware)

# --- Router Mounts ---
app.include_router(auth.router, prefix=f"{settings.API_V1_STR}/auth", tags=["auth"])
app.include_router(videos.router, prefix=f"{settings.API_V1_STR}/videos", tags=["videos"])
app.include_router(clips.router, prefix=f"{settings.API_V1_STR}/clips", tags=["clips"])
app.include_router(templates.router, prefix=f"{settings.API_V1_STR}/templates", tags=["templates"])
app.include_router(publish.router, prefix=f"{settings.API_V1_STR}/publish", tags=["publish"])
app.include_router(storage.router, prefix=f"{settings.API_V1_STR}/storage", tags=["storage"])
app.include_router(billing.router, prefix=f"{settings.API_V1_STR}/billing", tags=["billing"])
app.include_router(dashboard.router, prefix=f"{settings.API_V1_STR}/dashboard", tags=["dashboard"])
app.include_router(health.router, prefix=f"{settings.API_V1_STR}/health", tags=["health"])
app.include_router(jobs.router, prefix=f"{settings.API_V1_STR}/jobs", tags=["jobs"])

# --- WebSocket Hub ---
class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)

manager = ConnectionManager()

@app.websocket("/ws/jobs/{job_id}")
async def job_status_endpoint(websocket: WebSocket, job_id: str):
    await websocket.accept()
    logger.info(f"WebSocket connected for job: {job_id}")
    stages = [
        {"stage": "upload", "message": "Uploading video...", "progress": 10},
        {"stage": "transcribe", "message": "Transcribing audio...", "progress": 30},
        {"stage": "detect", "message": "Detecting key moments...", "progress": 55},
        {"stage": "score", "message": "Analyzing virality scores...", "progress": 85},
        {"stage": "export", "message": "Preparing clips...", "progress": 100},
    ]
    
    try:
        for stage in stages:
            await asyncio.sleep(1.5) # Simulate work
            await websocket.send_json({
                "job_id": job_id,
                "status": "processing",
                **stage
            })
        
        await asyncio.sleep(1)
        await websocket.send_json({
            "job_id": job_id,
            "status": "completed",
            "message": "Analysis complete!",
            "progress": 100
        })
    except Exception:
        pass
    finally:
        await websocket.close()

@app.websocket("/ws/{client_id}")
async def websocket_endpoint(websocket: WebSocket, client_id: int):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            await manager.broadcast(f"Client #{client_id} says: {data}")
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        await manager.broadcast(f"Client #{client_id} left the chat")

@app.get("/")
async def root():
    return {"message": "Welcome to ClipAI Neural API", "version": "1.0.0"}
