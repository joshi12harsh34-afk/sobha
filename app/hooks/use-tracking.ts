'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackPageView, trackClick, trackFormSubmit, trackCall, trackTabClick } from '@/lib/tracking';

/**
 * Hook to automatically track page views
 */
export function usePageTracking() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Defer page tracking until after initial render to avoid blocking
    // Use a small timeout to ensure page is interactive
    const timeoutId = setTimeout(() => {
      trackPageView();
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [pathname, searchParams]);
}

/**
 * Hook for tracking clicks
 */
export function useClickTracking() {
  return {
    trackClick: (eventName: string, metadata?: Record<string, any>) => {
      trackClick(eventName, { metadata });
    },
    trackFormSubmit: (
      formName: string,
      userData?: { name?: string; email?: string; phone?: string },
      metadata?: Record<string, any>
    ) => {
      trackFormSubmit(formName, userData, { metadata });
    },
    trackCall: (phoneNumber?: string, metadata?: Record<string, any>) => {
      trackCall(phoneNumber, { metadata });
    },
    trackTabClick: (tabName: string, metadata?: Record<string, any>) => {
      trackTabClick(tabName, { metadata });
    },
  };
}
