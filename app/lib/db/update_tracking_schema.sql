-- Update user_activity table to ensure event_name is never null
-- First, update existing null values with generated event names

-- Update page_view events with null event_name
UPDATE user_activity 
SET event_name = 'page_view_' || COALESCE(
  CASE 
    WHEN pathname = '/' THEN 'home'
    WHEN pathname IS NOT NULL THEN REPLACE(REPLACE(pathname, '/', '_'), '-', '_')
    ELSE 'unknown'
  END,
  'unknown'
)
WHERE event_type = 'page_view' AND (event_name IS NULL OR event_name = '');

-- Update click events with null event_name
UPDATE user_activity 
SET event_name = 'click_' || COALESCE(
  CASE 
    WHEN pathname = '/' THEN 'home'
    WHEN pathname IS NOT NULL THEN REPLACE(REPLACE(pathname, '/', '_'), '-', '_')
    ELSE 'unknown'
  END,
  'unknown'
)
WHERE event_type = 'click' AND (event_name IS NULL OR event_name = '');

-- Update form_submit events with null event_name
UPDATE user_activity 
SET event_name = 'form_submit_unknown'
WHERE event_type = 'form_submit' AND (event_name IS NULL OR event_name = '');

-- Update call events with null event_name
UPDATE user_activity 
SET event_name = 'call_button_click'
WHERE event_type = 'call' AND (event_name IS NULL OR event_name = '');

-- Update tab_click events with null event_name
UPDATE user_activity 
SET event_name = 'tab_click_unknown'
WHERE event_type = 'tab_click' AND (event_name IS NULL OR event_name = '');

-- Now alter the table to make event_name NOT NULL
ALTER TABLE user_activity 
ALTER COLUMN event_name SET NOT NULL;

-- Add a default value for future inserts (though we'll always provide one)
ALTER TABLE user_activity 
ALTER COLUMN event_name SET DEFAULT 'unknown_event';
