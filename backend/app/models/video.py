import enum
from datetime import datetime
from typing import Optional, List, Dict, Any
from sqlalchemy import String, Integer, Enum, ForeignKey, BigInteger, DECIMAL, JSON, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from app.models.base import BaseMixin
from app.models.user import SocialPlatform

class VideoStatus(str, enum.Enum):
    uploading = "uploading"
    ready = "ready"
    processing = "processing"
    failed = "failed"

class AIJobStatus(str, enum.Enum):
    pending = "pending"
    processing = "processing"
    completed = "completed"
    failed = "failed"
    cancelled = "cancelled"

class Video(Base, BaseMixin):
    __tablename__ = "videos"

    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    filename: Mapped[str] = mapped_column(String(255), nullable=False)
    original_url: Mapped[Optional[str]] = mapped_column(String)
    s3_key: Mapped[str] = mapped_column(String, nullable=False)
    duration_sec: Mapped[Optional[int]] = mapped_column(Integer)
    size_bytes: Mapped[Optional[int]] = mapped_column(BigInteger)
    mime_type: Mapped[Optional[str]] = mapped_column(String(100))
    status: Mapped[VideoStatus] = mapped_column(Enum(VideoStatus), default=VideoStatus.uploading, index=True)

    # Relationships
    user: Mapped["User"] = relationship(back_populates="videos")
    ai_jobs: Mapped[List["AIJob"]] = relationship(back_populates="video", cascade="all, delete-orphan")
    clips: Mapped[List["Clip"]] = relationship(back_populates="video", cascade="all, delete-orphan")

class AIJob(Base, BaseMixin):
    __tablename__ = "ai_jobs"

    video_id: Mapped[str] = mapped_column(ForeignKey("videos.id", ondelete="CASCADE"), index=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    status: Mapped[AIJobStatus] = mapped_column(Enum(AIJobStatus), default=AIJobStatus.pending, index=True)
    progress_pct: Mapped[int] = mapped_column(Integer, default=0)
    stage: Mapped[Optional[str]] = mapped_column(String(255))
    error_message: Mapped[Optional[str]] = mapped_column(String)
    model_version: Mapped[Optional[str]] = mapped_column(String(50))
    
    started_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    completed_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))

    # Relationships
    video: Mapped["Video"] = relationship(back_populates="ai_jobs")

class Clip(Base, BaseMixin):
    __tablename__ = "clips"

    video_id: Mapped[str] = mapped_column(ForeignKey("videos.id", ondelete="CASCADE"), index=True)
    ai_job_id: Mapped[Optional[str]] = mapped_column(ForeignKey("ai_jobs.id", ondelete="SET NULL"), index=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    
    start_ts_sec: Mapped[float] = mapped_column(DECIMAL(10, 3), nullable=False)
    end_ts_sec: Mapped[float] = mapped_column(DECIMAL(10, 3), nullable=False)
    duration_sec: Mapped[float] = mapped_column(DECIMAL(10, 3), nullable=False)
    
    virality_score: Mapped[Optional[int]] = mapped_column(Integer, index=True)
    transcript_segment: Mapped[Optional[Dict[str, Any]]] = mapped_column(JSON)
    suggested_caption: Mapped[Optional[str]] = mapped_column(String)
    suggested_hashtags: Mapped[List[str]] = mapped_column(JSON, default=list)
    
    s3_key_1080_vertical: Mapped[Optional[str]] = mapped_column(String)
    s3_key_720_vertical: Mapped[Optional[str]] = mapped_column(String)
    s3_key_1080_horizontal: Mapped[Optional[str]] = mapped_column(String)
    s3_key_720_horizontal: Mapped[Optional[str]] = mapped_column(String)
    
    thumbnail_url: Mapped[Optional[str]] = mapped_column(String)
    folder_id: Mapped[Optional[str]] = mapped_column(String) # Virtual folder ID

    # Relationships
    video: Mapped["Video"] = relationship(back_populates="clips")
    publish_jobs: Mapped[List["PublishJob"]] = relationship(back_populates="clip", cascade="all, delete-orphan")
