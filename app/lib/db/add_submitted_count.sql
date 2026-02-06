-- Add submitted_count column to leads table
ALTER TABLE leads 
ADD COLUMN IF NOT EXISTS submitted_count INTEGER DEFAULT 1;

-- Add submitted_count column to enquiries table
ALTER TABLE enquiries 
ADD COLUMN IF NOT EXISTS submitted_count INTEGER DEFAULT 1;

-- Update existing records to have submitted_count = 1
UPDATE leads SET submitted_count = 1 WHERE submitted_count IS NULL;
UPDATE enquiries SET submitted_count = 1 WHERE submitted_count IS NULL;

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_leads_phone_submitted ON leads(phone, submitted_count);
CREATE INDEX IF NOT EXISTS idx_enquiries_phone_submitted ON enquiries(phone, submitted_count);
