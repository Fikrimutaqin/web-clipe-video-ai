import enum
from datetime import datetime
from typing import Optional, List
from sqlalchemy import String, Boolean, Enum, ForeignKey, BigInteger, DateTime
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from app.models.base import BaseMixin

class SocialPlatform(str, enum.Enum):
    tiktok = "tiktok"
    youtube = "youtube"
    instagram = "instagram"

class User(Base, BaseMixin):
    __tablename__ = "users"

    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    name: Mapped[Optional[str]] = mapped_column(String(255))
    avatar_url: Mapped[Optional[str]] = mapped_column(String)
    google_id: Mapped[Optional[str]] = mapped_column(String(255), unique=True, index=True)
    
    plan_id: Mapped[Optional[str]] = mapped_column(ForeignKey("plans.id"))
    storage_used_bytes: Mapped[int] = mapped_column(BigInteger, default=0)
    
    timezone: Mapped[str] = mapped_column(String(100), default="UTC")
    language: Mapped[str] = mapped_column(String(10), default="en")

    # Relationships
    social_accounts: Mapped[List["SocialAccount"]] = relationship(back_populates="user", cascade="all, delete-orphan")
    videos: Mapped[List["Video"]] = relationship(back_populates="user", cascade="all, delete-orphan")
    subscriptions: Mapped[List["Subscription"]] = relationship(back_populates="user", cascade="all, delete-orphan")

class SocialAccount(Base, BaseMixin):
    __tablename__ = "social_accounts"

    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    platform: Mapped[SocialPlatform] = mapped_column(Enum(SocialPlatform), nullable=False)
    platform_user_id: Mapped[str] = mapped_column(String(255), nullable=False)
    platform_username: Mapped[Optional[str]] = mapped_column(String(255))
    
    access_token: Mapped[str] = mapped_column(String, nullable=False) # Encrypted
    refresh_token: Mapped[Optional[str]] = mapped_column(String) # Encrypted
    token_expires_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))
    
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

    # Relationships
    user: Mapped["User"] = relationship(back_populates="social_accounts")
