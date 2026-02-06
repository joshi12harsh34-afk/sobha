/**
 * Google Analytics Tracking Utility
 * Integrates with the existing tracking system to send events to GA
 */

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// GTM Helper functions
export function pushToDataLayer(data: Record<string, any>) {
  if (typeof window === 'undefined' || !window.dataLayer) return;
  window.dataLayer.push(data);
}

export function trackGTMEvent(eventName: string, eventData?: Record<string, any>) {
  pushToDataLayer({
    event: eventName,
    ...eventData,
  });
}

// Use direct GA ID as requested (no env)
const GA_TRACKING_ID = 'G-JHT8YGP76L';

/**
 * Initialize Google Analytics
 */
export function initGoogleAnalytics() {
  if (typeof window === 'undefined') return;

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: any[]) {
    window.dataLayer.push(args);
  };

  // Load GA script
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
  document.head.appendChild(script1);

  // Initialize GA
  window.gtag('js', new Date());
  window.gtag('config', GA_TRACKING_ID, {
    page_path: window.location.pathname,
  });
}

/**
 * Track page view in Google Analytics
 */
export function trackGAPageView(path: string, title?: string) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('config', GA_TRACKING_ID, {
    page_path: path,
    page_title: title || document.title,
  });
}

/**
 * Track event in Google Analytics
 */
export function trackGAEvent(
  eventName: string,
  eventCategory: string,
  eventLabel?: string,
  value?: number,
  customParams?: Record<string, any>
) {
  if (typeof window === 'undefined' || !window.gtag) return;

  const params: any = {
    event_category: eventCategory,
    ...(eventLabel && { event_label: eventLabel }),
    ...(value !== undefined && { value }),
    ...customParams,
  };

  window.gtag('event', eventName, params);
}

/**
 * Track click event
 */
export function trackGAClick(
  eventName: string,
  location?: string,
  metadata?: Record<string, any>
) {
  trackGAEvent(eventName, 'Click', location, undefined, {
    ...metadata,
    location: location || 'unknown',
  });
}

/**
 * Track form submission
 */
export function trackGAFormSubmit(
  formName: string,
  formLocation?: string,
  metadata?: Record<string, any>
) {
  trackGAEvent('form_submit', 'Form', formName, undefined, {
    form_name: formName,
    form_location: formLocation || 'unknown',
    ...metadata,
  });
}

/**
 * Track call button click
 */
export function trackGACall(
  phoneNumber?: string,
  location?: string,
  metadata?: Record<string, any>
) {
  trackGAEvent('call_button_click', 'Engagement', phoneNumber || 'unknown', undefined, {
    phone_number: phoneNumber,
    location: location || 'unknown',
    ...metadata,
  });
}

/**
 * Track tab click
 */
export function trackGATabClick(
  tabName: string,
  location?: string,
  metadata?: Record<string, any>
) {
  trackGAEvent('tab_click', 'Navigation', tabName, undefined, {
    tab_name: tabName,
    location: location || 'unknown',
    ...metadata,
  });
}
