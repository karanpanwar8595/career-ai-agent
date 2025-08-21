import { DashboardLayout } from '@/components/dashboard-layout';
import ResumeParser from '@/components/features/resume-parser';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Welcome to CareerWise AI</h1>
          <p className="text-muted-foreground">
            Your personal AI-powered career assistant. Start by uploading your resume.
          </p>
        </header>
        <Card>
          <CardHeader>
            <CardTitle>Resume Parser</CardTitle>
            <CardDescription>Upload your resume to extract skills, experience, and education.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResumeParser />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}