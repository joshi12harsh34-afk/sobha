/**
 * API Configuration for Next.js API Routes
 * 
 * This file handles API endpoint URLs.
 * Uses Next.js API routes (relative paths) for same-origin requests.
 */

export const getApiUrl = (endpoint: string): string => {
  // Remove leading slash if present
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
  // Use relative path for Next.js API routes
  return `/api/${cleanEndpoint}`;
};
