import { z } from 'zod';

export function sanitizeText(input: string): string {
  return input.replace(/[<>]/g, '').trim();
}

export const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name is required').max(100),
  email: z.string().email('Valid corporate email is required').max(150),
  password: z.string().min(8, 'Password must be at least 8 characters').max(100),
  accountRole: z.enum(['BUSINESS', 'PROVIDER', 'SUPPLIER']),
  companyName: z.string().min(2, 'Company or organization name is required').max(150),
  gstin: z.string().max(15).optional().or(z.literal('')),
  contactPhone: z.string().min(7, 'Valid contact phone is required').max(25),
  city: z.string().min(2, 'City is required').max(80),
  state: z.string().min(2, 'State is required').max(80),
  address: z.string().min(5, 'Business address is required').max(250),
  description: z.string().max(500).optional().or(z.literal('')),
  acceptedTerms: z.literal(true, { message: 'You must accept the Terms & Conditions and Privacy Policy' }),
  marketingOptIn: z.boolean().optional().default(false),
});

export const loginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(1, 'Password is required'),
});
