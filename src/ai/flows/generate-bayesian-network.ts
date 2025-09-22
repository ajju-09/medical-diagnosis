// src/ai/flows/generate-bayesian-network.ts
'use server';

/**
 * @fileOverview Dynamically creates a Bayesian network based on user-selected symptoms.
 *
 * - generateBayesianNetwork - A function that generates a Bayesian network.
 * - GenerateBayesianNetworkInput - The input type for the generateBayesianNetwork function.
 * - GenerateBayesianNetworkOutput - The return type for the generateBayesianNetwork function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBayesianNetworkInputSchema = z.object({
  symptoms: z
    .array(z.string())
    .describe('A list of symptoms selected by the user.'),
});
export type GenerateBayesianNetworkInput = z.infer<typeof GenerateBayesianNetworkInputSchema>;

const GenerateBayesianNetworkOutputSchema = z.object({
  networkDefinition: z
    .string()
    .describe(
      'A string representation of the Bayesian network, including nodes, edges, and conditional probabilities.'
    ),
});
export type GenerateBayesianNetworkOutput = z.infer<typeof GenerateBayesianNetworkOutputSchema>;

export async function generateBayesianNetwork(
  input: GenerateBayesianNetworkInput
): Promise<GenerateBayesianNetworkOutput> {
  return generateBayesianNetworkFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBayesianNetworkPrompt',
  input: {schema: GenerateBayesianNetworkInputSchema},
  output: {schema: GenerateBayesianNetworkOutputSchema},
  prompt: `You are an expert in Bayesian networks and probabilistic modeling.

  Based on the following symptoms provided by the user, create a Bayesian network definition.
  The network should model the conditional probabilities and dependencies between the symptoms and possible diseases.
  Consider common medical knowledge and relationships when creating the network.

  Symptoms: {{symptoms}}

  Return a string representation of the Bayesian network, including nodes (symptoms and diseases),
  edges (dependencies), and conditional probabilities.
  Ensure the representation is clear and easily parsable.
  The response should be just the Bayesian Network definition and nothing else.`,
});

const generateBayesianNetworkFlow = ai.defineFlow(
  {
    name: 'generateBayesianNetworkFlow',
    inputSchema: GenerateBayesianNetworkInputSchema,
    outputSchema: GenerateBayesianNetworkOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
