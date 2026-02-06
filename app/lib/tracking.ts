/**
 * User Activity Tracking Utility
 * Tracks page views, clicks, form submissions, and other user interactions
 * Also sends events to Google Analytics
 */

import {
  trackGAPageView,
  trackGAClick,
  trackGAFormSubmit,
  trackGACall,
  trackGATabClick,
  pushToDataLayer,
} from './analytics';

export type EventType = 'page_view' | 'click' | 'form_submit' | 'call' | 'tab_click';

export interface TrackingData {
  eventType: EventType;
  eventName?: string;
  pageUrl: string;
  pathname?: string;
  searchParams?: string;
  eventSourceUrl?: string;
  fbp?: string; // Facebook Pixel ID
  fbc?: string; // Facebook Click ID
  userName?: string;
  userEmail?: string;
  userPhone?: string;
  referrer?: string;
  metadata?: Record<string, any>;
}

/**
 * Track user activity
 */
export async function trackActivity(data: TrackingData): Promise<void> {
  try {
    // Get current page URL
    const pageUrl = typeof window !== 'undefined' ? window.location.href : data.pageUrl;
    const pathname = typeof window !== 'undefined' ? window.location.pathname : data.pathname;
    const searchParams = typeof window !== 'undefined' 
      ? window.location.search.substring(1) 
      : data.searchParams;
    const referrer = typeof window !== 'undefined' 
      ? document.referrer 
      : data.referrer;

    // Get Facebook Pixel data from cookies
    const fbp = getCookie('_fbp');
    const fbc = getCookie('_fbc');

    const payload: TrackingData = {
      ...data,
      pageUrl: pageUrl || data.pageUrl,
      pathname: pathname || data.pathname,
      searchParams: searchParams || data.searchParams,
      eventSourceUrl: pageUrl || data.eventSourceUrl,
      referrer: referrer || data.referrer,
      fbp: fbp || data.fbp,
      fbc: fbc || data.fbc,
    };

    // Fire-and-forget tracking - non-blocking but immediate
    // Use fetch with keepalive to ensure request completes even if page unloads
    if (typeof window !== 'undefined') {
      fetch('/api/tracking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'same-origin',
        keepalive: true, // Ensures request completes even if page unloads
        body: JSON.stringify(payload),
      }).catch(() => {
        // Silently fail - tracking should not interrupt user experience
      });
    }
  } catch (error) {
    // Log errors but don't interrupt user experience
    console.error('Tracking error:', error);
  }
}

/**
 * Track page view
 */
export function trackPageView(additionalData?: Partial<TrackingData>): void {
  if (typeof window === 'undefined') return;

  // Generate event name from pathname
  const pathname = window.location.pathname;
  const eventName = `page_view_${pathname === '/' ? 'home' : pathname.replace(/^\//, '').replace(/\//g, '_') || 'unknown'}`;

  // Track in our database
  trackActivity({
    eventType: 'page_view',
    eventName: additionalData?.eventName || eventName,
    pageUrl: window.location.href,
    pathname: pathname,
    searchParams: window.location.search.substring(1),
    eventSourceUrl: window.location.href,
    ...additionalData,
  });

  // Track in Google Analytics
  trackGAPageView(pathname, document.title);

  // Track in Google Tag Manager (if enabled)
  if (typeof window !== 'undefined' && window.dataLayer) {
    pushToDataLayer({
      event: 'page_view',
      page_path: pathname,
      page_title: document.title,
      page_url: window.location.href,
      ...additionalData?.metadata,
    });
  }
}

/**
 * Track click event
 */
export function trackClick(
  eventName: string,
  additionalData?: Partial<TrackingData>
): void {
  if (typeof window === 'undefined') return;

  trackActivity({
    eventType: 'click',
    eventName,
    pageUrl: window.location.href,
    pathname: window.location.pathname,
    searchParams: window.location.search.substring(1),
    eventSourceUrl: window.location.href,
    ...additionalData,
  });

  // Track in Google Analytics
  trackGAClick(eventName, additionalData?.metadata?.location, additionalData?.metadata);

  // Track in Google Tag Manager (if enabled)
  if (typeof window !== 'undefined' && window.dataLayer) {
    pushToDataLayer({
      event: 'click',
      event_name: eventName,
      page_path: window.location.pathname,
      page_url: window.location.href,
      ...additionalData?.metadata,
    });
  }
}

/**
 * Track form submission
 */
export function trackFormSubmit(
  formName: string,
  userData?: { name?: string; email?: string; phone?: string },
  additionalData?: Partial<TrackingData>
): void {
  if (typeof window === 'undefined') return;

  trackActivity({
    eventType: 'form_submit',
    eventName: formName,
    pageUrl: window.location.href,
    pathname: window.location.pathname,
    searchParams: window.location.search.substring(1),
    eventSourceUrl: window.location.href,
    userName: userData?.name,
    userEmail: userData?.email,
    userPhone: userData?.phone,
    ...additionalData,
  });

  // Track in Google Analytics (without PII)
  trackGAFormSubmit(formName, additionalData?.metadata?.location, {
    ...additionalData?.metadata,
    // Don't send PII to GA
  });

  // Track in Google Tag Manager (if enabled)
  if (typeof window !== 'undefined' && window.dataLayer) {
    pushToDataLayer({
      event: 'form_submit',
      form_name: formName,
      page_path: window.location.pathname,
      page_url: window.location.href,
      ...additionalData?.metadata,
      // Note: Don't send PII to GTM either unless configured in GTM
    });
  }
}

/**
 * Track call button click
 */
export function trackCall(
  phoneNumber?: string,
  additionalData?: Partial<TrackingData>
): void {
  if (typeof window === 'undefined') return;

  trackActivity({
    eventType: 'call',
    eventName: 'call_button_click',
    pageUrl: window.location.href,
    pathname: window.location.pathname,
    searchParams: window.location.search.substring(1),
    eventSourceUrl: window.location.href,
    userPhone: phoneNumber,
    metadata: phoneNumber ? { phoneNumber } : undefined,
    ...additionalData,
  });

  // Track in Google Analytics
  trackGACall(phoneNumber, additionalData?.metadata?.location, additionalData?.metadata);

  // Track in Google Tag Manager (if enabled)
  if (typeof window !== 'undefined' && window.dataLayer) {
    pushToDataLayer({
      event: 'call_button_click',
      page_path: window.location.pathname,
      page_url: window.location.href,
      ...additionalData?.metadata,
    });
  }
}

/**
 * Track tab click
 */
export function trackTabClick(
  tabName: string,
  additionalData?: Partial<TrackingData>
): void {
  if (typeof window === 'undefined') return;

  trackActivity({
    eventType: 'tab_click',
    eventName: tabName,
    pageUrl: window.location.href,
    pathname: window.location.pathname,
    searchParams: window.location.search.substring(1),
    eventSourceUrl: window.location.href,
    ...additionalData,
  });

  // Track in Google Analytics
  trackGATabClick(tabName, additionalData?.metadata?.location, additionalData?.metadata);

  // Track in Google Tag Manager (if enabled)
  if (typeof window !== 'undefined' && window.dataLayer) {
    pushToDataLayer({
      event: 'tab_click',
      tab_name: tabName,
      page_path: window.location.pathname,
      page_url: window.location.href,
      ...additionalData?.metadata,
    });
  }
}

/**
 * Get cookie value by name
 */
function getCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined;
  
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop()?.split(';').shift();
  }
  return undefined;
}
