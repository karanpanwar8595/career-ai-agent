"use client";

import { useState } from 'react';
import { getCompanyInsightsAction, type GetCompanyInsightsOutput } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, Loader2, Building, Users, Briefcase, Star, Banknote, PenSquare } from 'lucide-react';

export default function CompanyInsights() {
  const { toast } = useToast();
  const [insights, setInsights] = useState<GetCompanyInsightsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [companyName, setCompanyName] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName) {
      toast({
        variant: 'destructive',
        title: 'Company Name Required',
        description: 'Please enter a company name.',
      });
      return;
    }
    
    setIsLoading(true);
    setInsights(null);
    const result = await getCompanyInsightsAction(companyName);
    setIsLoading(false);

    if (result.success && result.data) {
      setInsights(result.data);
      toast({
        title: 'Success',
        description: `Insights for ${companyName} generated.`,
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
      <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row items-center gap-4">
        <Input 
          placeholder="Enter company name (e.g., Google)" 
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          required
          className="flex-grow"
        />
        <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
          {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Search className="mr-2" />}
          Get Insights
        </Button>
      </form>
      
      {isLoading && <LoadingSkeleton />}

      {insights && (
        <Card className="animate-in fade-in-50">
          <CardHeader>
            <CardTitle asChild as="h3" className="flex items-center"><Building className="mr-2 text-primary" />{companyName}</CardTitle>
            <CardDescription>{insights.companyOverview}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InfoCard icon={Users} title="Company Size" content={insights.size} />
                <InfoCard icon={Briefcase} title="Industry" content={insights.industry} />
                <InfoCard icon={PenSquare} title="Culture" content={insights.culture} />
                <InfoCard icon={Star} title="Reviews" content={insights.reviews} />
                <InfoCard icon={Banknote} title="Salary Benchmarks" content={insights.salaryBenchmarks} className="md:col-span-2" />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function InfoCard({ icon: Icon, title, content, className }: { icon: React.ElementType, title: string, content: string, className?: string }) {
    return (
        <div className={className}>
            <h3 className="flex items-center text-lg font-semibold mb-2">
              <Icon className="mr-2 text-primary h-5 w-5" /> {title}
            </h3>
            <p className="text-sm text-muted-foreground">{content}</p>
        </div>
    )
}

function LoadingSkeleton() {
    return (
        <Card>
            <CardHeader>
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-4 w-full mt-2" />
                <Skeleton className="h-4 w-2/3 mt-2" />
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className={i === 4 ? "md:col-span-2" : ""}>
                        <Skeleton className="h-6 w-1/4 mb-2" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4 mt-2" />
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
