'use server';

/**
 * @fileOverview An AI agent that provides key insights about companies.
 *
 * - getCompanyInsights - A function that retrieves company insights.
 * - GetCompanyInsightsInput - The input type for the getCompanyInsights function.
 * - GetCompanyInsightsOutput - The return type for the getCompanyInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetCompanyInsightsInputSchema = z.object({
  companyName: z.string().describe('The name of the company to get insights for.'),
});
export type GetCompanyInsightsInput = z.infer<typeof GetCompanyInsightsInputSchema>;

const GetCompanyInsightsOutputSchema = z.object({
  companyOverview: z.string().describe('A summary of the company, including its size, industry, culture, and other relevant information.'),
  size: z.string().describe('The size of the company (e.g., number of employees).'),
  industry: z.string().describe('The industry the company operates in.'),
  culture: z.string().describe('A description of the company culture.'),
  reviews: z.string().describe('A summary of employee reviews.'),
  salaryBenchmarks: z.string().describe('Salary benchmarks for different roles within the company.'),
});
export type GetCompanyInsightsOutput = z.infer<typeof GetCompanyInsightsOutputSchema>;

export async function getCompanyInsights(input: GetCompanyInsightsInput): Promise<GetCompanyInsightsOutput> {
  return getCompanyInsightsFlow(input);
}

const getCompanyInsightsPrompt = ai.definePrompt({
  name: 'getCompanyInsightsPrompt',
  input: {schema: GetCompanyInsightsInputSchema},
  output: {schema: GetCompanyInsightsOutputSchema},
  prompt: `You are an AI assistant that provides key insights about companies.

  Based on the company name provided, you will research and provide a summary of the company, including its size, industry, culture, employee reviews, and salary benchmarks.
  Use your knowledge and web search to gather the most accurate and up-to-date information.

  Company Name: {{{companyName}}}

  Output the information in a structured format as described by the output schema.`, 
});

const getCompanyInsightsFlow = ai.defineFlow(
  {
    name: 'getCompanyInsightsFlow',
    inputSchema: GetCompanyInsightsInputSchema,
    outputSchema: GetCompanyInsightsOutputSchema,
  },
  async input => {
    const {output} = await getCompanyInsightsPrompt(input);
    return output!;
  }
);
