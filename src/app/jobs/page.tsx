import { DashboardLayout } from '@/components/dashboard-layout';
import JobRecommendations from '@/components/features/job-recommendations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function JobsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Job Matches</h1>
          <p className="text-muted-foreground">
            Discover job opportunities tailored to your skills and experience.
          </p>
        </header>
        <Card>
          <CardHeader>
            <CardTitle>AI-Powered Recommendations</CardTitle>
            <CardDescription>Generate personalized job recommendations based on your resume.</CardDescription>
          </CardHeader>
          <CardContent>
            <JobRecommendations />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
