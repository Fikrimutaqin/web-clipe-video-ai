-- ClipAI Database Schema
-- Version: 1.0
-- Target: PostgreSQL 15

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- --- ENUMS ---

CREATE TYPE social_platform AS ENUM ('tiktok', 'youtube', 'instagram');
CREATE TYPE video_status AS ENUM ('uploading', 'ready', 'processing', 'failed');
CREATE TYPE ai_job_status AS ENUM ('pending', 'processing', 'completed', 'failed', 'cancelled');
CREATE TYPE publish_status AS ENUM ('pending', 'scheduled', 'publishing', 'published', 'failed');
CREATE TYPE subscription_status AS ENUM ('active', 'past_due', 'cancelled', 'paused');
CREATE TYPE payment_provider AS ENUM ('stripe', 'xendit');
CREATE TYPE payment_status AS ENUM ('pending', 'completed', 'failed', 'refunded');

-- --- AUTOMATION: UPDATED_AT TRIGGER ---

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- --- TABLES ---

-- 1. PLANS
CREATE TABLE plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    storage_limit_gb INTEGER NOT NULL,
    clips_per_month INTEGER NOT NULL,
    price_monthly_usd DECIMAL(10, 2) NOT NULL,
    price_annual_usd DECIMAL(10, 2) NOT NULL,
    price_monthly_idr DECIMAL(15, 2) NOT NULL,
    stripe_price_monthly VARCHAR(255),
    stripe_price_annual VARCHAR(255),
    features_json JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);
COMMENT ON TABLE plans IS 'Subscription tiers and their associated limits/pricing.';

-- 2. USERS
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    avatar_url TEXT,
    google_id VARCHAR(255) UNIQUE,
    plan_id UUID REFERENCES plans(id),
    storage_used_bytes BIGINT DEFAULT 0,
    timezone VARCHAR(100) DEFAULT 'UTC',
    language VARCHAR(10) DEFAULT 'en',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);
COMMENT ON TABLE users IS 'Core user accounts and their preferences.';

-- 3. SOCIAL ACCOUNTS
CREATE TABLE social_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    platform social_platform NOT NULL,
    platform_user_id VARCHAR(255) NOT NULL,
    platform_username VARCHAR(255),
    access_token TEXT NOT NULL, -- Encrypted at app level
    refresh_token TEXT,          -- Encrypted at app level
    token_expires_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(user_id, platform, platform_user_id)
);
COMMENT ON TABLE social_accounts IS 'OAuth connections to TikTok, YouTube, and Instagram.';

-- 4. VIDEOS
CREATE TABLE videos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    filename VARCHAR(255) NOT NULL,
    original_url TEXT,
    s3_key TEXT NOT NULL,
    duration_sec INTEGER,
    size_bytes BIGINT,
    mime_type VARCHAR(100),
    status video_status DEFAULT 'uploading',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);
COMMENT ON TABLE videos IS 'Long-form source videos uploaded by users.';

-- 5. AI JOBS
CREATE TABLE ai_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    video_id UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status ai_job_status DEFAULT 'pending',
    progress_pct INTEGER DEFAULT 0 CHECK (progress_pct >= 0 AND progress_pct <= 100),
    stage VARCHAR(255),
    error_message TEXT,
    model_version VARCHAR(50),
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);
COMMENT ON TABLE ai_jobs (
    is 'Tracking of neural processing tasks for video curation.'
);

-- 6. CLIPS
CREATE TABLE clips (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    video_id UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
    ai_job_id UUID REFERENCES ai_jobs(id) ON DELETE SET NULL,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    start_ts_sec DECIMAL(10, 3) NOT NULL,
    end_ts_sec DECIMAL(10, 3) NOT NULL,
    duration_sec DECIMAL(10, 3) NOT NULL,
    virality_score INTEGER CHECK (virality_score >= 0 AND virality_score <= 100),
    transcript_segment JSONB,
    suggested_caption TEXT,
    suggested_hashtags JSONB DEFAULT '[]',
    s3_key_1080_vertical TEXT,
    s3_key_720_vertical TEXT,
    s3_key_1080_horizontal TEXT,
    s3_key_720_horizontal TEXT,
    thumbnail_url TEXT,
    folder_id UUID, -- Virtual folder ID for UI organization
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);
COMMENT ON TABLE clips IS 'Extracted video segments optimized for viral consumption.';

-- 7. TEMPLATES
CREATE TABLE templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    platform social_platform NOT NULL,
    thumbnail_url TEXT,
    config_json JSONB NOT NULL DEFAULT '{}',
    is_public BOOLEAN DEFAULT false,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);
COMMENT ON TABLE templates IS 'Visual presets and layout configurations for video editing.';

-- 8. PUBLISH JOBS
CREATE TABLE publish_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    clip_id UUID NOT NULL REFERENCES clips(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    social_account_id UUID NOT NULL REFERENCES social_accounts(id) ON DELETE CASCADE,
    platform social_platform NOT NULL,
    status publish_status DEFAULT 'pending',
    metadata_json JSONB NOT NULL DEFAULT '{}',
    scheduled_at TIMESTAMPTZ,
    published_at TIMESTAMPTZ,
    platform_post_id VARCHAR(255),
    error_message TEXT,
    retry_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);
COMMENT ON TABLE publish_jobs IS 'Queue for deploying clips to social media platforms.';

-- 9. SUBSCRIPTIONS
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    plan_id UUID NOT NULL REFERENCES plans(id),
    stripe_customer_id VARCHAR(255),
    stripe_sub_id VARCHAR(255) UNIQUE,
    status subscription_status NOT NULL,
    current_period_start TIMESTAMPTZ NOT NULL,
    current_period_end TIMESTAMPTZ NOT NULL,
    cancelled_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);
COMMENT ON TABLE subscriptions IS 'Active and historical billing subscription data.';

-- 10. PAYMENTS
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount_cents INTEGER NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    provider payment_provider NOT NULL,
    provider_payment_id VARCHAR(255) UNIQUE,
    status payment_status NOT NULL,
    invoice_url TEXT,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);
COMMENT ON TABLE payments IS 'Transaction ledger for all user payments.';

-- --- INDEXES ---

CREATE INDEX idx_users_plan_id ON users(plan_id);
CREATE INDEX idx_social_accounts_user_id ON social_accounts(user_id);
CREATE INDEX idx_social_accounts_platform ON social_accounts(platform);
CREATE INDEX idx_videos_user_id ON videos(user_id);
CREATE INDEX idx_videos_status ON videos(status);
CREATE INDEX idx_ai_jobs_video_id ON ai_jobs(video_id);
CREATE INDEX idx_ai_jobs_user_id ON ai_jobs(user_id);
CREATE INDEX idx_ai_jobs_status ON ai_jobs(status);
CREATE INDEX idx_clips_video_id ON clips(video_id);
CREATE INDEX idx_clips_user_id ON clips(user_id);
CREATE INDEX idx_clips_virality_score ON clips(virality_score);
CREATE INDEX idx_templates_user_id ON templates(user_id);
CREATE INDEX idx_templates_platform ON templates(platform);
CREATE INDEX idx_publish_jobs_clip_id ON publish_jobs(clip_id);
CREATE INDEX idx_publish_jobs_user_id ON publish_jobs(user_id);
CREATE INDEX idx_publish_jobs_status ON publish_jobs(status);
CREATE INDEX idx_publish_jobs_scheduled_at ON publish_jobs(scheduled_at);
CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_stripe_sub_id ON subscriptions(stripe_sub_id);
CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_payments_status ON payments(status);

-- --- TRIGGERS ---

DO $$
DECLARE
    t text;
BEGIN
    FOR t IN 
        SELECT table_name FROM information_schema.tables 
        WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
    LOOP
        EXECUTE format('CREATE TRIGGER trigger_update_updated_at BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();', t);
    END LOOP;
END $$;

-- --- SEED DATA ---

INSERT INTO plans (name, storage_limit_gb, clips_per_month, price_monthly_usd, price_annual_usd, price_monthly_idr, stripe_price_monthly, stripe_price_annual, features_json)
VALUES 
('Free', 1, 10, 0.00, 0.00, 0.00, NULL, NULL, '{"transcription": "basic", "quality": "720p"}'),
('Starter', 5, 30, 9.99, 99.00, 150000.00, 'price_starter_monthly', 'price_starter_annual', '{"transcription": "standard", "quality": "1080p"}'),
('Creator Pro', 25, 100, 29.99, 299.00, 450000.00, 'price_pro_monthly', 'price_pro_annual', '{"transcription": "high_precision", "quality": "4k", "multi_user": true}'),
('Team', 100, 500, 79.99, 799.00, 1200000.00, 'price_team_monthly', 'price_team_annual', '{"transcription": "premium", "quality": "4k", "multi_user": true, "api_access": true}');
