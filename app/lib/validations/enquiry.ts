import { z } from 'zod';

// Base schema with common fields
const baseEnquirySchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number'),
  projectInterested: z.string().min(1, 'Project interest is required'),
});

// Schema for enquiry (without date/time)
export const createEnquirySchema = baseEnquirySchema;

// Schema for schedule visit (with date/time)
export const createScheduleSchema = baseEnquirySchema.extend({
  scheduledDate: z.string().min(1, 'Please select a date for your visit'),
  scheduledTime: z.string().min(1, 'Please select a time for your visit'),
});

export type CreateEnquiryInput = z.infer<typeof createEnquirySchema>;
export type CreateScheduleInput = z.infer<typeof createScheduleSchema>;
