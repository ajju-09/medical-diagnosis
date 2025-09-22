import { config } from 'dotenv';
config();

import '@/ai/flows/provide-ranked-diagnoses.ts';
import '@/ai/flows/generate-bayesian-network.ts';