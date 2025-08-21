import { DashboardLayout } from '@/components/dashboard-layout';
import InterviewPrep from '@/components/features/interview-prep';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function InterviewPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Interview Prep</h1>
          <p className="text-muted-foreground">
            Generate tailored interview questions to help you prepare.
          </p>
        </header>
        <Card>
            <CardHeader>
                <CardTitle>AI-Powered Question Generator</CardTitle>
                <CardDescription>Enter a job description and company info to get started.</CardDescription>
            </CardHeader>
            <CardContent>
                <InterviewPrep />
            </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
