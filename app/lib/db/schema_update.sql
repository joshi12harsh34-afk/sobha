-- Add scheduled visit date and time fields to enquiries table
ALTER TABLE enquiries 
ADD COLUMN IF NOT EXISTS scheduled_date DATE,
ADD COLUMN IF NOT EXISTS scheduled_time TIME;
