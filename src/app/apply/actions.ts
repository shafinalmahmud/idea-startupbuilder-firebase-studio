'use server';

import {
  aiApplicationEvaluation,
  type AiApplicationEvaluationOutput,
} from '@/ai/flows/ai-application-evaluation';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const formSchema = z.object({
  applicationText: z.string(),
  executionGoal: z.string(),
});

export async function handleSubmitApplication(values: unknown) {
  const parsedValues = formSchema.safeParse(values);

  if (!parsedValues.success) {
    throw new Error('Invalid form data.');
  }

  let evaluationResult: AiApplicationEvaluationOutput;
  try {
    evaluationResult = await aiApplicationEvaluation(parsedValues.data);
  } catch (error) {
    console.error('AI Evaluation Error:', error);
    throw new Error('The AI evaluation service failed to process the request.');
  }

  const resultParams = new URLSearchParams({
    result: JSON.stringify(evaluationResult),
  });

  redirect(`/apply/result?${resultParams.toString()}`);
}
