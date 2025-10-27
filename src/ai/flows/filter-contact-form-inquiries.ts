'use server';
/**
 * @fileOverview AI assistant to analyze and filter contact form inquiries based on their relevance and urgency.
 *
 * - filterContactFormInquiries - A function that handles the filtering of contact form inquiries.
 * - FilterContactFormInquiriesInput - The input type for the filterContactFormInquiries function.
 * - FilterContactFormInquiriesOutput - The return type for the filterContactFormInquiries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FilterContactFormInquiriesInputSchema = z.object({
  inquiry: z.string().describe('The inquiry text from the contact form.'),
});
export type FilterContactFormInquiriesInput = z.infer<typeof FilterContactFormInquiriesInputSchema>;

const FilterContactFormInquiriesOutputSchema = z.object({
  isRelevant: z.boolean().describe('Whether the inquiry is relevant to AI engineering services.'),
  urgency: z.enum(['high', 'medium', 'low']).describe('The urgency level of the inquiry.'),
  reason: z.string().describe('The reason for the relevance and urgency assessment.'),
});
export type FilterContactFormInquiriesOutput = z.infer<typeof FilterContactFormInquiriesOutputSchema>;

export async function filterContactFormInquiries(input: FilterContactFormInquiriesInput): Promise<FilterContactFormInquiriesOutput> {
  return filterContactFormInquiriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'filterContactFormInquiriesPrompt',
  input: {schema: FilterContactFormInquiriesInputSchema},
  output: {schema: FilterContactFormInquiriesOutputSchema},
  prompt: `You are an AI assistant that filters contact form inquiries for an AI engineer.

  Analyze the following inquiry and determine its relevance to AI engineering services and its urgency.

  Inquiry: {{{inquiry}}}

  Provide a reason for your assessment.

  Format your response as a JSON object with the following keys:
  - isRelevant (boolean): Whether the inquiry is relevant to AI engineering services.
  - urgency (string): The urgency level of the inquiry (high, medium, or low).
  - reason (string): The reason for the relevance and urgency assessment.

  Make sure the output can be parsed by JSON.parse.

  Here's an example of how you should respond:

  {
    "isRelevant": true,
    "urgency": "high",
    "reason": "The inquiry is about developing a custom AI model, which is a core AI engineering service, and the client needs it urgently."
  }`,
});

const filterContactFormInquiriesFlow = ai.defineFlow(
  {
    name: 'filterContactFormInquiriesFlow',
    inputSchema: FilterContactFormInquiriesInputSchema,
    outputSchema: FilterContactFormInquiriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
