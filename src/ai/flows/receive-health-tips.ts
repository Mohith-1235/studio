'use server';

/**
 * @fileOverview Flow for providing users with periodic health tips.
 *
 * - receiveHealthTips - A function that sends health tips to the user.
 * - ReceiveHealthTipsInput - The input type for the receiveHealthTips function.
 * - ReceiveHealthTipsOutput - The return type for the receiveHealthTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReceiveHealthTipsInputSchema = z.object({
  topic: z
    .string()
    .optional()
    .describe('Optional topic to filter health tips.'),
});
export type ReceiveHealthTipsInput = z.infer<typeof ReceiveHealthTipsInputSchema>;

const ReceiveHealthTipsOutputSchema = z.object({
  tip: z.string().describe('A helpful health tip.'),
});
export type ReceiveHealthTipsOutput = z.infer<typeof ReceiveHealthTipsOutputSchema>;

export async function receiveHealthTips(input: ReceiveHealthTipsInput): Promise<ReceiveHealthTipsOutput> {
  return receiveHealthTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'receiveHealthTipsPrompt',
  input: {schema: ReceiveHealthTipsInputSchema},
  output: {schema: ReceiveHealthTipsOutputSchema},
  prompt: `You are a health expert providing helpful health tips.

  {% if topic %}
  The user is interested in tips about {{topic}}.
  {% endif %}

  Provide one actionable health tip.  The tip should be no more than 2 sentences.
  Avoid mentioning specific product names.
  Do not offer medical advice, and suggest consulting a doctor for specific conditions.`,
});

const receiveHealthTipsFlow = ai.defineFlow(
  {
    name: 'receiveHealthTipsFlow',
    inputSchema: ReceiveHealthTipsInputSchema,
    outputSchema: ReceiveHealthTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
