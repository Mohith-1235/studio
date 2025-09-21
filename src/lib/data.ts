import type { LucideIcon } from 'lucide-react';
import { Phone, Ambulance, Hospital } from 'lucide-react';

export interface Vaccination {
  age: string;
  vaccine: string;
  protectsAgainst: string;
}

export const vaccinationSchedule: Vaccination[] = [
  { age: 'Birth', vaccine: 'BCG, OPV 0, Hep B 1', protectsAgainst: 'Tuberculosis, Polio, Hepatitis B' },
  { age: '6 Weeks', vaccine: 'DTwP 1, IPV 1, Hib 1, Rotavirus 1, PCV 1', protectsAgainst: 'Diphtheria, Tetanus, Pertussis, Polio, Haemophilus influenzae type B, Rotaviral diarrhea, Pneumococcal disease' },
  { age: '10 Weeks', vaccine: 'DTwP 2, IPV 2, Hib 2, Rotavirus 2, PCV 2', protectsAgainst: 'Diphtheria, Tetanus, Pertussis, Polio, Haemophilus influenzae type B, Rotaviral diarrhea, Pneumococcal disease' },
  { age: '14 Weeks', vaccine: 'DTwP 3, IPV 3, Hib 3, Rotavirus 3, PCV 3', protectsAgainst: 'Diphtheria, Tetanus, Pertussis, Polio, Haemophilus influenzae type B, Rotaviral diarrhea, Pneumococcal disease' },
  { age: '6 Months', vaccine: 'Influenza (Yearly)', protectsAgainst: 'Influenza virus' },
  { age: '9 Months', vaccine: 'MMR 1', protectsAgainst: 'Mumps, Measles, Rubella' },
  { age: '12 Months', vaccine: 'Typhoid Conjugate Vaccine', protectsAgainst: 'Typhoid fever' },
  { age: '15 Months', vaccine: 'MMR 2, Varicella 1', protectsAgainst: 'Mumps, Measles, Rubella, Chickenpox' },
  { age: '16-18 Months', vaccine: 'DTwP B1, IPV B1, Hib B1', protectsAgainst: 'Booster doses for Diphtheria, Tetanus, Pertussis, Polio, Haemophilus influenzae type B' },
];

export interface EmergencyContact {
  name: string;
  number: string;
  type: 'Ambulance' | 'Hospital' | 'Helpline';
  Icon: LucideIcon;
}

export const emergencyContacts: EmergencyContact[] = [
    { name: 'National Ambulance Service', number: '102', type: 'Ambulance', Icon: Ambulance },
    { name: 'National Emergency Helpline', number: '112', type: 'Helpline', Icon: Phone },
    { name: 'District Hospital', number: '108', type: 'Hospital', Icon: Hospital },
    { name: 'Child Helpline', number: '1098', type: 'Helpline', Icon: Phone },
    { name: 'Women Helpline', number: '1091', type: 'Helpline', Icon: Phone },
];
