'use server';

import type { ContactFormData } from '@/lib/schemas';

// Server action simulation
export async function submitContactForm(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  console.log('Form data received on server:', data);
  // In a real application, you would process this data, e.g., send an email or save to a database.
  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
  return { success: true, message: 'Your message has been sent successfully!' };
}
