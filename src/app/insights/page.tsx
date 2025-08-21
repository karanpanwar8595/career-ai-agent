import { DashboardLayout } from '@/components/dashboard-layout';
import CompanyInsights from '@/components/features/company-insights';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function InsightsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Company Insights</h1>
          <p className="text-muted-foreground">
            Get key insights on companies you're interested in.
          </p>
        </header>
        <Card>
            <CardHeader>
                <CardTitle>Company Research</CardTitle>
                <CardDescription>Enter a company name to get an AI-generated overview.</CardDescription>
            </CardHeader>
            <CardContent>
                <CompanyInsights />
            </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
