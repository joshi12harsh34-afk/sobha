import { z } from 'zod';

export const createLeadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(100, 'Name cannot exceed 100 characters'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number'),
  projectInterested: z.enum(
    ['3 BHK', '3 BHK Premium', '3 BHK + Study', '4 BHK'],
    {
      errorMap: () => ({ message: 'Please select a valid project type' }),
    }
  ),
  message: z
    .string()
    .trim()
    .max(500, 'Message cannot exceed 500 characters')
    .optional(),
  source: z.string().optional().default('Website'),
});

export const updateLeadSchema = z.object({
  status: z
    .enum(['new', 'contacted', 'qualified', 'converted', 'lost'])
    .optional(),
  notes: z.string().trim().optional(),
  assignedTo: z.string().trim().optional(),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;
export type UpdateLeadInput = z.infer<typeof updateLeadSchema>;
