'use server';

import { z } from 'zod';
import { symptomChecker } from '@/ai/flows/symptom-checker';
import { preventiveHealthcareEducation } from '@/ai/flows/preventative-healthcare-education';
import { receiveHealthTips } from '@/ai/flows/receive-health-tips';

const symptomSchema = z.object({
  symptoms: z.string().min(10, 'Please describe your symptoms in more detail.'),
});

export async function getSymptomAnalysis(prevState: any, formData: FormData) {
  const validatedFields = symptomSchema.safeParse({
    symptoms: formData.get('symptoms'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await symptomChecker({ symptoms: validatedFields.data.symptoms });
    return { data: result };
  } catch (error) {
    console.error(error);
    return { error: { server: 'An AI error occurred. Please try again later.' } };
  }
}


const preventiveCareSchema = z.object({
    language: z.string().min(1, "Please select a language."),
});

export async function getPreventiveInfo(prevState: any, formData: FormData) {
    const validatedFields = preventiveCareSchema.safeParse({
        language: formData.get('language'),
    });

    if (!validatedFields.success) {
        return {
            error: "Please select a language."
        }
    }

    try {
        const result = await preventiveHealthcareEducation({ language: validatedFields.data.language });
        return { data: result };
    } catch (error) {
        console.error(error);
        return { error: 'An AI error occurred while fetching information. Please try again.' };
    }
}


export async function getHealthTip() {
    try {
        const result = await receiveHealthTips({});
        return { data: result.tip };
    } catch (error) {
        console.error(error);
        return { error: 'Could not fetch a new health tip.' };
    }
}
