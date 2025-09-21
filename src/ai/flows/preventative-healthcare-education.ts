// src/ai/flows/preventative-healthcare-education.ts
'use server';

/**
 * @fileOverview Provides information on preventive healthcare measures, including hygiene practices and healthy diets.
 * - preventiveHealthcareEducation - A function that provides preventive healthcare information to the user.
 * - PreventiveHealthcareEducationInput - The input type for the preventiveHealthcareEducation function.
 * - PreventiveHealthcareEducationOutput - The return type for the preventiveHealthcareEducation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PreventiveHealthcareEducationInputSchema = z.object({
  language: z.string().describe('The language to provide the information in.'),
});
export type PreventiveHealthcareEducationInput = z.infer<typeof PreventiveHealthcareEducationInputSchema>;

const PreventiveHealthcareEducationOutputSchema = z.object({
  information: z.string().describe('Information on preventive healthcare measures, including hygiene practices and healthy diets.'),
});
export type PreventiveHealthcareEducationOutput = z.infer<typeof PreventiveHealthcareEducationOutputSchema>;

export async function preventiveHealthcareEducation(input: PreventiveHealthcareEducationInput): Promise<PreventiveHealthcareEducationOutput> {
  return preventiveHealthcareEducationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'preventiveHealthcareEducationPrompt',
  input: {schema: PreventiveHealthcareEducationInputSchema},
  output: {schema: PreventiveHealthcareEducationOutputSchema},
  prompt: `You are an AI assistant providing information on preventive healthcare measures. Provide information on hygiene practices and healthy diets in the requested language.  The requested language is: {{{language}}}.`,
});

const preventiveHealthcareEducationFlow = ai.defineFlow(
  {
    name: 'preventiveHealthcareEducationFlow',
    inputSchema: PreventiveHealthcareEducationInputSchema,
    outputSchema: PreventiveHealthcareEducationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
