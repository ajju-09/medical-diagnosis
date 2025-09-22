import {
  Thermometer,
  BrainCircuit,
  Bug,
  Wind,
  ShieldX,
  ZapOff,
  type LucideIcon,
} from 'lucide-react';

export type Symptom = {
  id: string;
  name: string;
  Icon: LucideIcon;
};

export const commonSymptoms: Symptom[] = [
  { id: 'fever', name: 'Fever', Icon: Thermometer },
  { id: 'headache', name: 'Headache', Icon: BrainCircuit },
  { id: 'cough', name: 'Cough', Icon: Bug },
  { id: 'fatigue', name: 'Fatigue', Icon: ZapOff },
  { id: 'dizziness', name: 'Dizziness', Icon: Wind },
  { id: 'nausea', name: 'Nausea', Icon: ShieldX },
  { id: 'shortness_of_breath', name: 'Shortness of Breath', Icon: Wind },
  { id: 'sore_throat', name: 'Sore Throat', Icon: BrainCircuit },
  { id: 'muscle_ache', name: 'Muscle Ache', Icon: ZapOff },
];
