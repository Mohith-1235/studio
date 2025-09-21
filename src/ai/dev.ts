import { config } from 'dotenv';
config();

import '@/ai/flows/symptom-checker.ts';
import '@/ai/flows/receive-health-tips.ts';
import '@/ai/flows/preventative-healthcare-education.ts';