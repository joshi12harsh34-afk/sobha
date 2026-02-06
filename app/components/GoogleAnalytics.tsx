'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { initGoogleAnalytics, trackGAPageView } from '@/lib/analytics';

/**
 * Google Analytics Component
 * Initializes GA and tracks page views
 */
export function GoogleAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    // Initialize Google Analytics
    initGoogleAnalytics();
  }, []);

  useEffect(() => {
    // Track page view on route change
    if (pathname) {
      trackGAPageView(pathname);
    }
  }, [pathname]);

  return null;
}
