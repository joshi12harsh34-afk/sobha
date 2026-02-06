# User Activity Tracking Implementation

## Overview

A comprehensive user activity tracking system has been implemented to track all user interactions, page views, and form submissions across the website.

## Database Schema

### `user_activity` Table

Created in PostgreSQL with the following fields:

- `id` - Primary key (SERIAL)
- `event_type` - Type of event: 'page_view', 'click', 'form_submit', 'call', 'tab_click'
- `event_name` - Specific name of the event (e.g., 'enquiry_form', 'call_button_click')
- `page_url` - Full URL of the page
- `pathname` - URL pathname
- `search_params` - URL search parameters
- `event_source_url` - Source URL
- `fbp` - Facebook Pixel ID (from cookie)
- `fbc` - Facebook Click ID (from cookie)
- `user_name` - User's name (if available)
- `user_email` - User's email (if available)
- `user_phone` - User's phone (if available)
- `ip_address` - User's IP address
- `user_agent` - Browser user agent
- `referrer` - HTTP referrer
- `metadata` - Additional data as JSONB
- `created_at` - Timestamp

## API Endpoints

### POST /api/tracking

Track user activity.

**Request Body:**
```json
{
  "eventType": "page_view" | "click" | "form_submit" | "call" | "tab_click",
  "eventName": "specific_event_name",
  "pageUrl": "https://example.com/page",
  "pathname": "/page",
  "searchParams": "param=value",
  "eventSourceUrl": "https://example.com",
  "fbp": "facebook_pixel_id",
  "fbc": "facebook_click_id",
  "userName": "John Doe",
  "userEmail": "john@example.com",
  "userPhone": "1234567890",
  "referrer": "https://referrer.com",
  "metadata": { "additional": "data" }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Activity tracked successfully",
  "trackingId": 123
}
```

### GET /api/tracking

Get tracking statistics (optional, for admin use).

**Query Parameters:**
- `eventType` - Filter by event type
- `limit` - Number of records to return (default: 100)

## Tracking Implementation

### Automatic Page View Tracking

Page views are automatically tracked when:
- User navigates to a new page
- URL pathname or search params change

**Location:** `app/components/PageTracking.tsx` (added to layout)

### Manual Tracking Functions

#### 1. Track Click Events
```typescript
trackClick('button_name', { metadata: 'value' });
```

#### 2. Track Form Submissions
```typescript
trackFormSubmit('form_name', {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '1234567890'
}, { metadata: 'value' });
```

#### 3. Track Call Button Clicks
```typescript
trackCall('+91 99997 00602', { buttonType: 'header' });
```

#### 4. Track Tab Clicks
```typescript
trackTabClick('tab_name', { metadata: 'value' });
```

## Tracked Events

### Page Views
- ✅ Automatically tracked on all page navigation

### Button Clicks
- ✅ Navigation links (Header - desktop & mobile)
- ✅ "ENQUIRE NOW" floating button
- ✅ "Schedule Site Visit" buttons (all pages)
- ✅ "View Price List" buttons
- ✅ "View All Amenities" buttons
- ✅ "View Complete Location Details" buttons
- ✅ Mobile menu toggle

### Form Submissions
- ✅ Contact Form (main form)
- ✅ Enquiry Form (modal - enquiry type)
- ✅ Schedule Visit Form (modal - schedule type)

### Call Button Clicks
- ✅ Header call buttons (desktop & mobile)
- ✅ Floating call button
- ✅ Price card "Request A Call" buttons
- ✅ CTA section "Call Now" buttons

### Social Media
- ✅ WhatsApp button click

## Usage in Components

### Using the Hook

```typescript
import { useClickTracking } from '@/hooks/use-tracking';

function MyComponent() {
  const { trackClick, trackCall, trackFormSubmit, trackTabClick } = useClickTracking();
  
  const handleButtonClick = () => {
    trackClick('my_button', { section: 'hero' });
  };
}
```

### Direct Function Calls

```typescript
import { trackClick, trackCall } from '@/lib/tracking';

trackClick('event_name', { metadata: 'value' });
```

## Data Collected

### Automatic Data
- Page URL (full)
- Pathname
- Search parameters
- IP address (server-side)
- User agent (server-side)
- Referrer
- Facebook Pixel ID (`_fbp` cookie)
- Facebook Click ID (`_fbc` cookie)
- Timestamp

### User-Provided Data (when available)
- Name
- Email
- Phone number

### Event-Specific Metadata
- Button location/type
- Form type
- Apartment type
- Section name
- Additional context

## Database Setup

The tracking table was created using:
```sql
-- Run: app/lib/db/tracking_schema.sql
```

Or manually:
```bash
psql -U postgres -d eldeco7peaks -f app/lib/db/tracking_schema.sql
```

## Example Queries

### Get all page views
```sql
SELECT * FROM user_activity WHERE event_type = 'page_view' ORDER BY created_at DESC;
```

### Get all form submissions
```sql
SELECT * FROM user_activity WHERE event_type = 'form_submit' ORDER BY created_at DESC;
```

### Get clicks by event name
```sql
SELECT event_name, COUNT(*) as count 
FROM user_activity 
WHERE event_type = 'click' 
GROUP BY event_name 
ORDER BY count DESC;
```

### Get user journey (by phone number)
```sql
SELECT * FROM user_activity 
WHERE user_phone = '1234567890' 
ORDER BY created_at ASC;
```

## Privacy & Compliance

- IP addresses are collected for analytics purposes
- User data (name, email, phone) is only collected when explicitly provided by the user
- All tracking is done client-side with user consent
- Data is stored securely in PostgreSQL database
