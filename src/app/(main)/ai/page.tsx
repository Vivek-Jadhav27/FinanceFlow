'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Wand2 } from 'lucide-react';
import { useTransactions } from '@/hooks/use-transactions';
import { generateInsightsAction } from '@/lib/actions';
import type { AnalyzeSpendingInput } from '@/ai/flows/spending-analysis-insights';
import { useToast } from '@/hooks/use-toast';
import FinancialChat from '@/components/analysis/financial-chat';
import { Skeleton } from '@/components/ui/skeleton';

export default function AiPage() {
  const { transactions, loading } = useTransactions();
  const [insights, setInsights] = useState('');
  const [insightsLoading, setInsightsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateInsights = async () => {
    if (transactions.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No Data',
        description: 'There are no transactions to analyze.',
      });
      return;
    }

    setInsightsLoading(true);
    setInsights('');
    try {
      const preparedTransactions: AnalyzeSpendingInput['transactions'] = transactions.map((t) => ({
        ...t,
        date: t.date.toISOString(),
      }));

      const result = await generateInsightsAction({
        transactions: preparedTransactions,
      });

      setInsights(result.insights);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'The AI assistant could not generate insights. Please try again.',
      });
    } finally {
      setInsightsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid h-full flex-1 grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
            <Skeleton className="h-96" />
        </div>
        <div className="lg:col-span-1">
            <Skeleton className="h-96" />
        </div>
      </div>
    )
  }

  return (
    <div className="grid h-full flex-1 grid-cols-1 gap-6 lg:grid-cols-3">
      <main className="space-y-6 lg:col-span-2">
         <Card className='h-full'>
            <CardHeader>
                <CardTitle>Financial Assistant</CardTitle>
                <CardDescription>Ask questions about your transactions.</CardDescription>
            </CardHeader>
            <CardContent>
                <FinancialChat transactions={transactions} />
            </CardContent>
        </Card>
      </main>
      <aside className="lg:col-span-1">
        <Card>
          <CardHeader className='flex-row items-center justify-between'>
            <div>
              <CardTitle>AI-Powered Insights</CardTitle>
              <CardDescription>
                Get smart insights about your spending habits.
              </CardDescription>
            </div>
             <Button onClick={handleGenerateInsights} disabled={insightsLoading}>
                <Wand2 className="mr-2 h-4 w-4" />
                {insightsLoading ? 'Generating...' : 'Generate'}
            </Button>
          </CardHeader>
          <CardContent>
            {insightsLoading && (
              <div className="space-y-2">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            )}
            {insights && (
                <div className="prose prose-sm dark:prose-invert max-w-none text-foreground">
                  <p>{insights}</p>
                </div>
            )}
            {!insightsLoading && !insights && (
              <div className="flex h-24 items-center justify-center text-muted-foreground">
                Click "Generate" to get an AI summary of your spending.
              </div>
            )}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
