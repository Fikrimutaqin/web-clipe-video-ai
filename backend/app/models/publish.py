import enum
from datetime import datetime
from typing import Optional, Dict, Any
from sqlalchemy import String, Boolean, Enum, ForeignKey, JSON, DateTime, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from app.models.base import BaseMixin
from app.models.user import SocialPlatform
from app.models.video import AIJobStatus # Reusing enum for status states

class PublishStatus(str, enum.Enum):
    pending = "pending"
    scheduled = "scheduled"
    publishing = "publishing"
    published = "published"
    failed = "failed"

class Template(Base, BaseMixin):
    __tablename__ = "templates"

    name: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(String)
    category: Mapped[Optional[str]] = mapped_column(String(100))
    platform: Mapped[SocialPlatform] = mapped_column(Enum(SocialPlatform), nullable=False)
    thumbnail_url: Mapped[Optional[str]] = mapped_column(String)
    config_json: Mapped[Dict[str, Any]] = mapped_column(JSON, default=dict)
    is_public: Mapped[bool] = mapped_column(Boolean, default=False)
    user_id: Mapped[Optional[str]] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"), index=True)

class PublishJob(Base, BaseMixin):
    __tablename__ = "publish_jobs"

    clip_id: Mapped[str] = mapped_column(ForeignKey("clips.id", ondelete="CASCADE"), index=True)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    social_account_id: Mapped[str] = mapped_column(ForeignKey("social_accounts.id", ondelete="CASCADE"), index=True)
    
    platform: Mapped[SocialPlatform] = mapped_column(Enum(SocialPlatform), nullable=False)
    status: Mapped[PublishStatus] = mapped_column(Enum(PublishStatus), default=PublishStatus.pending, index=True)
    
    metadata_json: Mapped[Dict[str, Any]] = mapped_column(JSON, default=dict)
    
    scheduled_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True), index=True)
    published_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    
    platform_post_id: Mapped[Optional[str]] = mapped_column(String(255))
    error_message: Mapped[Optional[str]] = mapped_column(String)
    retry_count: Mapped[int] = mapped_column(Integer, default=0)

    # Relationships
    clip: Mapped["Clip"] = relationship(back_populates="publish_jobs")
