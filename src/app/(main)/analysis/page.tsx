'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Wand2 } from 'lucide-react';
import { useTransactions } from '@/hooks/use-transactions';
import SpendingPieChart from '@/components/analysis/spending-pie-chart';
import BudgetProgress from '@/components/analysis/budget-progress';
import { subMonths, addMonths, format } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import MonthlyTrendChart from '@/components/analysis/monthly-trend-chart';
import { generateInsightsAction } from '@/lib/actions';
import type { AnalyzeSpendingInput } from '@/ai/flows/spending-analysis-insights';
import { useToast } from '@/hooks/use-toast';
import FinancialChat from '@/components/analysis/financial-chat';

export default function AnalysisPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { transactions, loading } = useTransactions();
  const [insights, setInsights] = useState('');
  const [insightsLoading, setInsightsLoading] = useState(false);
  const { toast } = useToast();

  const goToPreviousMonth = () => {
    setCurrentDate((prev) => subMonths(prev, 1));
    setInsights(''); // Clear insights when month changes
  };
  const goToNextMonth = () => {
    setCurrentDate((prev) => addMonths(prev, 1));
    setInsights(''); // Clear insights when month changes
  };

  const filteredTransactions = transactions.filter(
    (t) =>
      t.date.getMonth() === currentDate.getMonth() &&
      t.date.getFullYear() === currentDate.getFullYear()
  );

  const expenseTransactions = filteredTransactions.filter((t) => t.type === 'expense');

  const handleGenerateInsights = async () => {
    if (filteredTransactions.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No Data',
        description: 'There are no transactions in this period to analyze.',
      });
      return;
    }

    setInsightsLoading(true);
    setInsights('');
    try {
      const preparedTransactions: AnalyzeSpendingInput['transactions'] = filteredTransactions.map((t) => ({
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
       <div className="space-y-6">
          <Skeleton className="h-28" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
           <Skeleton className="h-96" />
           <Skeleton className="h-96" />
        </div>
         <Skeleton className="h-96" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Spending Analysis</CardTitle>
              <CardDescription>
                An overview of your finances for {format(currentDate, 'MMMM yyyy')}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={goToPreviousMonth}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={goToNextMonth}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>
      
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
                {insightsLoading ? 'Generating...' : 'Generate Insights'}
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
                Click "Generate Insights" to get an AI summary of your spending for this month.
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Financial Assistant</CardTitle>
                <CardDescription>Ask questions about your transactions for the selected month.</CardDescription>
            </CardHeader>
            <CardContent>
                <FinancialChat transactions={filteredTransactions} />
            </CardContent>
        </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            {expenseTransactions.length > 0 ? (
              <SpendingPieChart transactions={expenseTransactions} />
            ) : (
              <div className="flex h-[350px] items-center justify-center text-muted-foreground">
                No expense data for this month.
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Budget Progress</CardTitle>
            <CardDescription>
              Track your spending against your monthly budgets.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BudgetProgress transactions={expenseTransactions} />
          </CardContent>
        </Card>
      </div>
      <MonthlyTrendChart transactions={transactions} />
    </div>
  );
}
