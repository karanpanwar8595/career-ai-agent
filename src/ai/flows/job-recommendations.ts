// This is a server-side file
'use server';

/**
 * @fileOverview Job recommendation AI agent.
 *
 * - jobRecommendations - A function that handles the job recommendation process.
 * - JobRecommendationsInput - The input type for the jobRecommendations function.
 * - JobRecommendationsOutput - The return type for the jobRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobRecommendationsInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text extracted from the user\'s resume.'),
});
export type JobRecommendationsInput = z.infer<typeof JobRecommendationsInputSchema>;

const JobRecommendationsOutputSchema = z.object({
  jobRecommendations: z.array(
    z.object({
      jobTitle: z.string().describe('The title of the job.'),
      company: z.string().describe('The company offering the job.'),
      location: z.string().describe('The location of the job.'),
      description: z.string().describe('A short description of the job.'),
      skillsMatch: z
        .number()
        .describe(
          'A number between 0 and 1 indicating how well the job matches the user\'s skills.'
        ),
      url: z.string().url().describe('The URL of the job posting.'),
    })
  ),
  skillsGapAnalysis: z
    .string()
    .describe(
      'An analysis of the skills gap between the user\'s resume and the recommended jobs, including learning opportunities to fill the gaps.'
    ),
});
export type JobRecommendationsOutput = z.infer<typeof JobRecommendationsOutputSchema>;

export async function jobRecommendations(input: JobRecommendationsInput): Promise<JobRecommendationsOutput> {
  return jobRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobRecommendationsPrompt',
  input: {schema: JobRecommendationsInputSchema},
  output: {schema: JobRecommendationsOutputSchema},
  prompt: `You are a career expert that recommends jobs to people based on their resume.

  Analyze the resume provided and recommend jobs that the user would be a good fit for. Include a skills gap analysis that will help the user improve their chances of getting hired.

  Resume:
  {{resumeText}}`,
});

const jobRecommendationsFlow = ai.defineFlow(
  {
    name: 'jobRecommendationsFlow',
    inputSchema: JobRecommendationsInputSchema,
    outputSchema: JobRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
