"use server";

import {
  parseResume as parseResumeFlow,
  type ParseResumeOutput,
} from '@/ai/flows/resume-parsing';
import {
  jobRecommendations as jobRecommendationsFlow,
  type JobRecommendationsOutput,
} from '@/ai/flows/job-recommendations';
import {
  getCompanyInsights as getCompanyInsightsFlow,
  type GetCompanyInsightsOutput,
} from '@/ai/flows/company-insights';
import {
  generateInterviewQuestions as generateInterviewQuestionsFlow,
  type GenerateInterviewQuestionsOutput,
} from '@/ai/flows/interview-prep';
import { z } from 'zod';

// Re-exporting types for easier access from client components
export type {
  ParseResumeOutput,
  JobRecommendationsOutput,
  GetCompanyInsightsOutput,
  GenerateInterviewQuestionsOutput,
};

const pdfDataUriSchema = z.string().startsWith('data:application/pdf;base64,');

export async function parseResumeAction(formData: FormData): Promise<{
  success: boolean;
  data?: ParseResumeOutput;
  error?: string;
}> {
  const file = formData.get('resume') as File | null;
  if (!file) {
    return { success: false, error: 'No resume file provided.' };
  }
  if (file.type !== 'application/pdf') {
      return { success: false, error: 'Invalid file type. Only PDF is accepted.' };
  }

  try {
    const buffer = await file.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    const resumeDataUri = `data:application/pdf;base64,${base64}`;

    const validation = pdfDataUriSchema.safeParse(resumeDataUri);
    if (!validation.success) {
      return { success: false, error: 'Failed to process file.' };
    }

    const result = await parseResumeFlow({ resumeDataUri });
    return { success: true, data: result };
  } catch (e) {
    console.error('parseResumeAction Error:', e);
    return { success: false, error: 'An unexpected error occurred while parsing the resume.' };
  }
}

export async function getJobRecommendationsAction(resumeData: ParseResumeOutput): Promise<{
    success: boolean;
    data?: JobRecommendationsOutput;
    error?: string;
}> {
    try {
        const resumeText = JSON.stringify(resumeData);
        const result = await jobRecommendationsFlow({ resumeText });
        return { success: true, data: result };
    } catch (e) {
        console.error('getJobRecommendationsAction Error:', e);
        return { success: false, error: 'An unexpected error occurred while generating job recommendations.' };
    }
}

export async function getCompanyInsightsAction(companyName: string): Promise<{
    success: boolean;
    data?: GetCompanyInsightsOutput;
    error?: string;
}> {
    if (!companyName) {
        return { success: false, error: 'Company name is required.' };
    }
    try {
        const result = await getCompanyInsightsFlow({ companyName });
        return { success: true, data: result };
    } catch (e) {
        console.error('getCompanyInsightsAction Error:', e);
        return { success: false, error: 'An unexpected error occurred while fetching company insights.' };
    }
}

export async function generateInterviewQuestionsAction(
  resumeData: ParseResumeOutput,
  jobDescription: string,
  companyInformation: string,
): Promise<{
    success: boolean;
    data?: GenerateInterviewQuestionsOutput;
    error?: string;
}> {
    if (!jobDescription) {
        return { success: false, error: 'Job description is required.' };
    }
    try {
        const result = await generateInterviewQuestionsFlow({ 
            resumeData: JSON.stringify(resumeData),
            jobDescription,
            companyInformation,
        });
        return { success: true, data: result };
    } catch (e) {
        console.error('generateInterviewQuestionsAction Error:', e);
        return { success: false, error: 'An unexpected error occurred while generating interview questions.' };
    }
}