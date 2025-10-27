'use server';

import { z } from 'zod';
import { filterContactFormInquiries } from '@/ai/flows/filter-contact-form-inquiries';
import { contactFormSchema } from '@/lib/types';

type ContactFormState = {
  success: boolean;
  message: string;
  analysis?: {
    isRelevant: boolean;
    urgency: 'high' | 'medium' | 'low';
    reason: string;
  };
};

export async function handleContactSubmit(
  data: z.infer<typeof contactFormSchema>
): Promise<ContactFormState> {
  const validation = contactFormSchema.safeParse(data);

  if (!validation.success) {
    return {
      success: false,
      message: 'Invalid form data. Please check your inputs.',
    };
  }

  try {
    const analysis = await filterContactFormInquiries({
      inquiry: validation.data.message,
    });

    // In a real application, you would now save the inquiry to a database,
    // send an email, etc., along with the AI's analysis.

    return {
      success: true,
      message: 'Thank you for your message! The AI assistant has processed your inquiry.',
      analysis,
    };
  } catch (error) {
    console.error('Error filtering inquiry:', error);
    return {
      success: false,
      message: 'An error occurred while processing your request. Please try again later.',
    };
  }
}
