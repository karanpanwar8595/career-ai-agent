"use client";

import { useRef, type FormEvent } from 'react';
import { useResume } from '@/context/resume-context';
import { parseResumeAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Upload, FileText, Briefcase, GraduationCap, Loader2 } from 'lucide-react';
import { Separator } from '../ui/separator';

export default function ResumeParser() {
  const { resumeData, setResumeData, isLoading, setIsLoading } = useResume();
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setResumeData(null);

    const formData = new FormData(event.currentTarget);
    const result = await parseResumeAction(formData);

    setIsLoading(false);
    if (result.success && result.data) {
      setResumeData(result.data);
      toast({
        title: 'Success',
        description: 'Your resume has been parsed successfully.',
      });
      formRef.current?.reset();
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
      <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4">
        <Input id="resume" name="resume" type="file" accept=".pdf" required className="flex-grow" />
        <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
          {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Upload className="mr-2" />}
          Parse Resume
        </Button>
      </form>

      {isLoading && (
        <Card>
          <CardContent className="p-6 flex flex-col items-center justify-center text-center text-muted-foreground space-y-4 min-h-[200px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="font-medium text-lg">Parsing your resume...</p>
            <p>This may take a moment. Please wait.</p>
          </CardContent>
        </Card>
      )}

      {resumeData && (
        <Card className="animate-in fade-in-50">
          <CardHeader>
            <CardTitle asChild as="h3"><h3>Parsed Resume Data</h3></CardTitle>
            <CardDescription>Here's the information we extracted from your resume.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="flex items-center text-lg font-semibold mb-3">
                <FileText className="mr-2 text-primary" /> Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {resumeData.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="flex items-center text-lg font-semibold mb-3">
                <Briefcase className="mr-2 text-primary" /> Experience
              </h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                {resumeData.experience.map((exp) => (
                  <li key={exp}>{exp}</li>
                ))}
              </ul>
            </div>
            <Separator />
            <div>
              <h3 className="flex items-center text-lg font-semibold mb-3">
                <GraduationCap className="mr-2 text-primary" /> Education
              </h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                {resumeData.education.map((edu) => (
                  <li key={edu}>{edu}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
