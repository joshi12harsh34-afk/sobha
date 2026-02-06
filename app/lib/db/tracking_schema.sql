-- User Activity Tracking Table
-- This table stores all user interactions and page views

CREATE TABLE IF NOT EXISTS user_activity (
    id SERIAL PRIMARY KEY,
    event_type VARCHAR(50) NOT NULL CHECK (event_type IN ('page_view', 'click', 'form_submit', 'call', 'tab_click')),
    event_name VARCHAR(255) NOT NULL DEFAULT 'unknown_event',
    page_url TEXT NOT NULL,
    pathname VARCHAR(500),
    search_params TEXT,
    event_source_url TEXT,
    
    -- Facebook tracking parameters
    fbp VARCHAR(255), -- Facebook Pixel ID
    fbc VARCHAR(255), -- Facebook Click ID
    
    -- User information (if available)
    user_name VARCHAR(100),
    user_email VARCHAR(255),
    user_phone VARCHAR(20),
    
    -- Technical details
    ip_address VARCHAR(45),
    user_agent TEXT,
    referrer TEXT,
    
    -- Additional metadata
    metadata JSONB, -- Store any additional data as JSON
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_user_activity_event_type ON user_activity(event_type);
CREATE INDEX IF NOT EXISTS idx_user_activity_created_at ON user_activity(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_activity_pathname ON user_activity(pathname);
CREATE INDEX IF NOT EXISTS idx_user_activity_user_phone ON user_activity(user_phone);
CREATE INDEX IF NOT EXISTS idx_user_activity_event_name ON user_activity(event_name);
