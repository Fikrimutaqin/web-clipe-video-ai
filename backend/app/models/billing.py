import enum
from datetime import datetime
from typing import Optional, List, Dict, Any
from sqlalchemy import String, Integer, Enum, ForeignKey, JSON, DateTime, DECIMAL
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from app.models.base import BaseMixin

class SubscriptionStatus(str, enum.Enum):
    active = "active"
    past_due = "past_due"
    cancelled = "cancelled"
    paused = "paused"

class PaymentProvider(str, enum.Enum):
    stripe = "stripe"
    xendit = "xendit"

class PaymentStatus(str, enum.Enum):
    pending = "pending"
    completed = "completed"
    failed = "failed"
    refunded = "refunded"

class Plan(Base, BaseMixin):
    __tablename__ = "plans"

    name: Mapped[str] = mapped_column(String(255), nullable=False)
    storage_limit_gb: Mapped[int] = mapped_column(Integer, nullable=False)
    clips_per_month: Mapped[int] = mapped_column(Integer, nullable=False)
    
    price_monthly_usd: Mapped[float] = mapped_column(DECIMAL(10, 2), nullable=False)
    price_annual_usd: Mapped[float] = mapped_column(DECIMAL(10, 2), nullable=False)
    price_monthly_idr: Mapped[float] = mapped_column(DECIMAL(15, 2), nullable=False)
    
    stripe_price_monthly: Mapped[Optional[str]] = mapped_column(String(255))
    stripe_price_annual: Mapped[Optional[str]] = mapped_column(String(255))
    
    features_json: Mapped[Dict[str, Any]] = mapped_column(JSON, default=dict)

    # Relationships
    subscriptions: Mapped[List["Subscription"]] = relationship(back_populates="plan")

class Subscription(Base, BaseMixin):
    __tablename__ = "subscriptions"

    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    plan_id: Mapped[str] = mapped_column(ForeignKey("plans.id"), index=True)
    
    stripe_customer_id: Mapped[Optional[str]] = mapped_column(String(255))
    stripe_sub_id: Mapped[Optional[str]] = mapped_column(String(255), unique=True, index=True)
    
    status: Mapped[SubscriptionStatus] = mapped_column(Enum(SubscriptionStatus), nullable=False, index=True)
    
    current_period_start: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    current_period_end: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    cancelled_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True))

    # Relationships
    user: Mapped["User"] = relationship(back_populates="subscriptions")
    plan: Mapped["Plan"] = relationship(back_populates="subscriptions")

class Payment(Base, BaseMixin):
    __tablename__ = "payments"

    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    amount_cents: Mapped[int] = mapped_column(Integer, nullable=False)
    currency: Mapped[str] = mapped_column(String(3), default="USD")
    
    provider: Mapped[PaymentProvider] = mapped_column(Enum(PaymentProvider), nullable=False)
    provider_payment_id: Mapped[Optional[str]] = mapped_column(String(255), unique=True, index=True)
    
    status: Mapped[PaymentStatus] = mapped_column(Enum(PaymentStatus), nullable=False, index=True)
    
    invoice_url: Mapped[Optional[str]] = mapped_column(String)
    description: Mapped[Optional[str]] = mapped_column(String)
