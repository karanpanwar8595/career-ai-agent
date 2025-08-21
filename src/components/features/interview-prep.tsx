"use client";

import { useState } from 'react';
import { useResume } from '@/context/resume-context';
import { generateInterviewQuestionsAction, type GenerateInterviewQuestionsOutput } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from '@/components/ui/skeleton';
import { Info, Sparkles, Loader2, ListChecks, Building, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function InterviewPrep() {
  const { resumeData } = useResume();
  const { toast } = useToast();
  const [questions, setQuestions] = useState<GenerateInterviewQuestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!resumeData) {
      toast({
        variant: 'destructive',
        title: 'No Resume Data',
        description: 'Please upload and parse your resume on the dashboard first.',
      });
      return;
    }
    
    setIsLoading(true);
    setQuestions(null);
    
    const formData = new FormData(e.currentTarget);
    const jobDescription = formData.get('jobDescription') as string;
    const companyInformation = formData.get('companyInformation') as string;
    
    const result = await generateInterviewQuestionsAction(resumeData, jobDescription, companyInformation);
    setIsLoading(false);

    if (result.success && result.data) {
      setQuestions(result.data);
      toast({
        title: 'Success',
        description: 'Interview questions generated.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'An unknown error occurred.',
      });
    }
  };

  if (!resumeData) {
      return (
        <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
          <Info className="mx-auto h-12 w-12 mb-4" />
          <p>Please upload your resume on the Dashboard page to generate interview questions.</p>
          <Button asChild variant="link" className="mt-2"><Link href="/">Go to Dashboard</Link></Button>
        </div>
      );
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleGenerate} className="space-y-4">
        <div>
          <Label htmlFor="jobDescription">Job Description</Label>
          <Textarea id="jobDescription" name="jobDescription" placeholder="Paste the job description here..." rows={8} required />
        </div>
        <div>
          <Label htmlFor="companyInformation">Company Information (Optional)</Label>
          <Textarea id="companyInformation" name="companyInformation" placeholder="Add any company details, culture, or values..." rows={4} />
        </div>
        <div className="text-center">
            <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
                Generate Questions
            </Button>
        </div>
      </form>
      
      {isLoading && <LoadingSkeleton />}

      {questions && (
        <Accordion type="single" collapsible defaultValue="item-1" className="w-full animate-in fade-in-50">
          <AccordionItem value="item-1">
            <AccordionTrigger>
                <div className="flex items-center font-semibold text-lg"><HelpCircle className="mr-2 text-primary" />Behavioral Questions</div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                {questions.behavioralQuestions.map((q, i) => <li key={`bh-${i}`}>{q}</li>)}
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>
                <div className="flex items-center font-semibold text-lg"><ListChecks className="mr-2 text-primary" />Technical Questions</div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                {questions.technicalQuestions.map((q, i) => <li key={`t-${i}`}>{q}</li>)}
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>
                <div className="flex items-center font-semibold text-lg"><Building className="mr-2 text-primary" />Company-Specific Questions</div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                {questions.companySpecificQuestions.map((q, i) => <li key={`cs-${i}`}>{q}</li>)}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </div>
  );
}

function LoadingSkeleton() {
    return (
        <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="border rounded-md p-4">
                    <Skeleton className="h-6 w-1/3" />
                </div>
            ))}
        </div>
    );
}
