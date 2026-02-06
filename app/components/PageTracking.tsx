'use client';

import { usePageTracking } from '@/hooks/use-tracking';

/**
 * Component to automatically track page views
 * Add this to your layout
 */
export function PageTracking() {
  usePageTracking();
  return null;
}
