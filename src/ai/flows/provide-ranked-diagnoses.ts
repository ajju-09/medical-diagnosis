// src/ai/flows/provide-ranked-diagnoses.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing a ranked list of possible diagnoses based on user-provided symptoms and a Bayesian network.
 *
 * - provideRankedDiagnoses - A function that takes a set of symptoms as input and returns a ranked list of possible diagnoses with likelihood scores.
 * - ProvideRankedDiagnosesInput - The input type for the provideRankedDiagnoses function.
 * - ProvideRankedDiagnosesOutput - The return type for the provideRankedDiagnoses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideRankedDiagnosesInputSchema = z.object({
  symptoms: z
    .array(z.string())
    .describe('An array of symptoms the user is experiencing.'),
  bayesianNetwork: z
    .string()
    .describe(
      'A string representation of the Bayesian network to use for diagnosis.'
    ),
});
export type ProvideRankedDiagnosesInput = z.infer<
  typeof ProvideRankedDiagnosesInputSchema
>;

const ProvideRankedDiagnosesOutputSchema = z.array(
  z.object({
    diagnosis: z.string().describe('The possible diagnosis.'),
    likelihood: z.number().describe('The likelihood score of the diagnosis.'),
  })
);
export type ProvideRankedDiagnosesOutput = z.infer<
  typeof ProvideRankedDiagnosesOutputSchema
>;

export async function provideRankedDiagnoses(
  input: ProvideRankedDiagnosesInput
): Promise<ProvideRankedDiagnosesOutput> {
  return provideRankedDiagnosesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideRankedDiagnosesPrompt',
  input: {schema: ProvideRankedDiagnosesInputSchema},
  output: {schema: ProvideRankedDiagnosesOutputSchema},
  prompt: `You are a medical diagnosis assistant. You will receive a set of symptoms and a Bayesian network. Based on the symptoms and the Bayesian network, provide a ranked list of possible diagnoses with likelihood scores.

Symptoms: {{{symptoms}}}
Bayesian Network: {{{bayesianNetwork}}}

Please provide the diagnoses in order of likelihood.

Output the diagnoses with likelihood scores in JSON format. Each diagnosis should have a likelihood score representing its probability given the symptoms and Bayesian network.`,
});

const provideRankedDiagnosesFlow = ai.defineFlow(
  {
    name: 'provideRankedDiagnosesFlow',
    inputSchema: ProvideRankedDiagnosesInputSchema,
    outputSchema: ProvideRankedDiagnosesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
