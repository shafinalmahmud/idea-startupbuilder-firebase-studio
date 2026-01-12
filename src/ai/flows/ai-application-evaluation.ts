'use server';

/**
 * @fileOverview Evaluates the quality and feasibility of founder applications using AI.
 *
 * - aiApplicationEvaluation - A function to evaluate founder applications.
 * - AiApplicationEvaluationInput - The input type for the aiApplicationEvaluation function.
 * - AiApplicationEvaluationOutput - The return type for the aiApplicationEvaluation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiApplicationEvaluationInputSchema = z.object({
  applicationText: z.string().describe('The full text of the founder application, including details about their skills, commitment, and execution goals.'),
  executionGoal: z.string().describe('The 30-day execution goal defined by the applicant.'),
});
export type AiApplicationEvaluationInput = z.infer<typeof AiApplicationEvaluationInputSchema>;

const AiApplicationEvaluationOutputSchema = z.object({
  qualityScore: z.number().describe('A score between 0 and 1 indicating the overall quality of the application. Higher scores indicate better quality.'),
  feasibilityAssessment: z.string().describe('A detailed assessment of the feasibility of the proposed execution goal within a 30-day timeframe.'),
  alignmentScore: z.number().describe('A score between 0 and 1 indicating how well the application aligns with the platform standards.'),
  recommendation: z.enum(['approve', 'reject', 'review']).describe('Recommendation for the application: approve, reject, or review manually.'),
  reason: z.string().describe('Reasoning behind the recommendation provided.'),
});
export type AiApplicationEvaluationOutput = z.infer<typeof AiApplicationEvaluationOutputSchema>;

export async function aiApplicationEvaluation(input: AiApplicationEvaluationInput): Promise<AiApplicationEvaluationOutput> {
  return aiApplicationEvaluationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiApplicationEvaluationPrompt',
  input: {schema: AiApplicationEvaluationInputSchema},
  output: {schema: AiApplicationEvaluationOutputSchema},
  prompt: `You are an expert application evaluator for a founder matching platform. Your task is to assess the quality, feasibility, and alignment of founder applications based on the provided text and execution goals.\n\nApplication Text: {{{applicationText}}}\n\nExecution Goal: {{{executionGoal}}}\n\nEvaluate the application and provide:
\n*   A quality score (0-1) reflecting the overall quality of the application. Justify your score.
*   A detailed feasibility assessment of the execution goal within a 30-day timeframe. Consider the ambition, scope, and resources required.
*   An alignment score (0-1) indicating how well the applicant aligns with the platform's emphasis on execution, commitment, and skill verification. Justify your score.
*   A recommendation (approve, reject, or review) based on your assessment.  Be strict - only approve applications that show clear promise and commitment.\n*   A concise reason for your recommendation.
\nEnsure the output is structured according to the defined schema, providing numeric scores where requested. Focus on identifying low-effort or unrealistic applications.\n\nOutput your reasoning for each score, and the final recommendation.`, // Ensure output matches schema
});

const aiApplicationEvaluationFlow = ai.defineFlow(
  {
    name: 'aiApplicationEvaluationFlow',
    inputSchema: AiApplicationEvaluationInputSchema,
    outputSchema: AiApplicationEvaluationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
