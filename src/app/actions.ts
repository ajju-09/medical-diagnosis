
'use server';

import { z } from 'zod';
import { generateBayesianNetwork } from '@/ai/flows/generate-bayesian-network';
import { provideRankedDiagnoses, type ProvideRankedDiagnosesOutput } from '@/ai/flows/provide-ranked-diagnoses';

const schema = z.object({
  symptoms: z.array(z.string()).min(1, { message: 'Please select at least one symptom.' }),
});

export type FormState = {
  message: string;
  diagnoses: ProvideRankedDiagnosesOutput | null;
  error?: string;
};

export async function getDiagnosisAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const symptoms = formData.getAll('symptoms') as string[];
  const validatedFields = schema.safeParse({ symptoms });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed',
      diagnoses: null,
      error: validatedFields.error.flatten().fieldErrors.symptoms?.[0],
    };
  }

  try {
    const bayesianNetworkResponse = await generateBayesianNetwork({
      symptoms: validatedFields.data.symptoms,
    });

    if (!bayesianNetworkResponse || !bayesianNetworkResponse.networkDefinition) {
      throw new Error('Failed to generate Bayesian network.');
    }

    const diagnosesResponse = await provideRankedDiagnoses({
      symptoms: validatedFields.data.symptoms,
      bayesianNetwork: bayesianNetworkResponse.networkDefinition,
    });

    if (!diagnosesResponse) {
        return {
          message: 'No diagnoses could be determined.',
          diagnoses: [],
          error: 'The AI model could not determine any diagnoses. Please try again with different symptoms.',
        };
    }
    
    if (diagnosesResponse.length === 0) {
        return {
          message: 'No diagnoses found.',
          diagnoses: [],
        };
    }

    return {
      message: 'Success',
      diagnoses: diagnosesResponse,
    };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return {
      message: 'Error during diagnosis',
      diagnoses: null,
      error: `An unexpected error occurred: ${errorMessage}`,
    };
  }
}
