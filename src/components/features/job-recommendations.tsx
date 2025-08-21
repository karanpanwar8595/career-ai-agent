"use client";

import { useState } from 'react';
import { useResume } from '@/context/resume-context';
import { getJobRecommendationsAction, type JobRecommendationsOutput } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb, Info, Search, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function JobRecommendations() {
  const { resumeData } = useResume();
  const { toast } = useToast();
  const [recommendations, setRecommendations] = useState<JobRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!resumeData) {
      toast({
        variant: 'destructive',
        title: 'No Resume Data',
        description: 'Please upload and parse your resume on the dashboard first.',
      });
      return;
    }
    
    setIsLoading(true);
    setRecommendations(null);
    const result = await getJobRecommendationsAction(resumeData);
    setIsLoading(false);

    if (result.success && result.data) {
      setRecommendations(result.data);
      toast({
        title: 'Success',
        description: 'Job recommendations generated.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'An unknown error occurred.',
      });
    }
  };

  return (
    <div className="space-y-6">
      {!resumeData && (
        <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
          <Info className="mx-auto h-12 w-12 mb-4" />
          <p>Please upload your resume on the Dashboard page to get job recommendations.</p>
          <Button asChild variant="link" className="mt-2"><Link href="/">Go to Dashboard</Link></Button>
        </div>
      )}

      {resumeData && (
        <div className="text-center">
            <Button onClick={handleGenerate} disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Search className="mr-2" />}
                Generate Job Recommendations
            </Button>
        </div>
      )}
      
      {isLoading && <LoadingSkeleton />}

      {recommendations && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.jobRecommendations.map((job, index) => (
              <Card key={index} className="flex flex-col animate-in fade-in-50">
                <CardHeader>
                  <CardTitle asChild as="h3"><h3>{job.jobTitle}</h3></CardTitle>
                  <CardDescription>{job.company} - {job.location}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-4">{job.description}</p>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium">Skills Match</span>
                      <span className="text-sm font-bold text-primary">{Math.round(job.skillsMatch * 100)}%</span>
                    </div>
                    <Progress value={job.skillsMatch * 100} />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <a href={job.url} target="_blank" rel="noopener noreferrer">View Job</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <Card>
            <CardHeader>
              <CardTitle asChild as="h3"><div className="flex items-center"><Lightbulb className="mr-2 text-primary"/>Skills Gap Analysis</div></CardTitle>
              <CardDescription>An analysis of your skills and how to improve.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{recommendations.skillsGapAnalysis}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}


function LoadingSkeleton() {
    return (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, index) => (
              <Card key={index}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <div className="pt-4">
                    <Skeleton className="h-4 w-1/4 mb-2" />
                    <Skeleton className="h-2 w-full" />
                  </div>
                </CardContent>
                <CardFooter>
                    <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            ))}
          </div>
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-1/3" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4 mt-2" />
            </CardContent>
          </Card>
        </div>
    );
}
