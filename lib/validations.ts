import { z } from 'zod';

export const registrationSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  studentId: z.string().min(1, 'Student ID is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  programName: z.string().min(1, 'Please select a program'),
  completionDate: z.string().min(1, 'Please select your completion date').refine(
    (val) => {
      const [year, month] = val.split('-').map(Number);
      const date = new Date(year, month - 1);
      const minDate = new Date(2025, 4); // May 2025
      const maxDate = new Date(2026, 4); // May 2026
      return date >= minDate && date <= maxDate;
    },
    'Completion date must be between May 2025 and May 2026'
  ),
  guestTickets: z.number().min(0).max(10),
  acknowledgmentEligibility: z.boolean().refine((val) => val === true, {
    message: 'You must confirm your graduation date',
  }),
  acknowledgmentRefund: z.boolean().refine((val) => val === true, {
    message: 'You must acknowledge the refund policy',
  }),
  acknowledgmentPolicy: z.boolean().refine((val) => val === true, {
    message: 'You must agree with the Kids Policy',
  }),
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;

export const PROGRAMS = [
  'Basic Relaxation Massage (BMT)',
  'Advanced Therapeutic Massage (AMT)',
  'Architectural Technology (AT)',
  'Diagnostic Medical Sonography (DMS)',
  'Global Operations and Supply Chain (GOSC)',
  'Medical Office Assistant and Unit Clerk (MOA)',
] as const;

export const TICKET_PRICE = 30;
