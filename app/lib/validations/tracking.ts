import { z } from 'zod';

export const trackingSchema = z.object({
  eventType: z.enum(['page_view', 'click', 'form_submit', 'call', 'tab_click']),
  eventName: z.string().optional().default(''), // Allow empty but will be generated if missing
  pageUrl: z.string().url('Invalid page URL'),
  pathname: z.string().optional(),
  searchParams: z.string().optional(),
  eventSourceUrl: z.string().url().optional().or(z.literal('')),
  fbp: z.string().optional(), // Facebook Pixel ID
  fbc: z.string().optional(), // Facebook Click ID
  userName: z.string().optional(),
  userEmail: z.string().email().optional().or(z.literal('')),
  userPhone: z.string().optional(),
  referrer: z.string().optional(),
  metadata: z.record(z.any()).optional(), // Additional data as JSON
});

export type TrackingInput = z.infer<typeof trackingSchema>;
