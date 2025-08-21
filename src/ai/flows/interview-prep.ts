'use server';

/**
 * @fileOverview Generates role-specific and company-specific interview questions for job interview preparation.
 *
 * - generateInterviewQuestions - A function that generates interview questions.
 * - GenerateInterviewQuestionsInput - The input type for the generateInterviewQuestions function.
 * - GenerateInterviewQuestionsOutput - The return type for the generateInterviewQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInterviewQuestionsInputSchema = z.object({
  resumeData: z
    .string()
    .describe('The parsed data from the user\'s resume.'),
  jobDescription: z
    .string()
    .describe('The job description for the role the user is interviewing for.'),
  companyInformation: z
    .string()
    .describe('Information about the company, including culture and values.'),
});
export type GenerateInterviewQuestionsInput = z.infer<
  typeof GenerateInterviewQuestionsInputSchema
>;

const GenerateInterviewQuestionsOutputSchema = z.object({
  behavioralQuestions: z
    .array(z.string())
    .describe('Behavioral interview questions tailored to the role and company.'),
  technicalQuestions: z
    .array(z.string())
    .describe('Technical interview questions specific to the role.'),
  companySpecificQuestions: z
    .array(z.string())
    .describe('Questions to ask the interviewer to show interest in the company.'),
});
export type GenerateInterviewQuestionsOutput = z.infer<
  typeof GenerateInterviewQuestionsOutputSchema
>;

export async function generateInterviewQuestions(
  input: GenerateInterviewQuestionsInput
): Promise<GenerateInterviewQuestionsOutput> {
  return generateInterviewQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInterviewQuestionsPrompt',
  input: {schema: GenerateInterviewQuestionsInputSchema},
  output: {schema: GenerateInterviewQuestionsOutputSchema},
  prompt: `You are an expert interview question generator.

  Based on the candidate's resume data, the job description, and company information, generate relevant interview questions.

  Resume Data: {{{resumeData}}}
  Job Description: {{{jobDescription}}}
  Company Information: {{{companyInformation}}}

  Consider behavioral questions to assess soft skills, technical questions to evaluate expertise, and company-specific questions to show the candidate's interest.

  Format the output as a JSON object with three arrays:
  - behavioralQuestions: An array of behavioral interview questions.
  - technicalQuestions: An array of technical interview questions.
  - companySpecificQuestions: An array of questions for the candidate to ask the interviewer.
  `,
});

const generateInterviewQuestionsFlow = ai.defineFlow(
  {
    name: 'generateInterviewQuestionsFlow',
    inputSchema: GenerateInterviewQuestionsInputSchema,
    outputSchema: GenerateInterviewQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
