'use server';

import * as z from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  message: z.string().min(10, {
    message: 'Message must be at least 10 characters.',
  }),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// Server action simulation
export async function submitContactForm(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  console.log('Form data received on server:', data);
  // In a real application, you would process this data, e.g., send an email or save to a database.
  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
  return { success: true, message: 'Your message has been sent successfully!' };
}
