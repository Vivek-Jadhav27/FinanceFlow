'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTransactions } from '@/hooks/use-transactions';
import SpendingPieChart from '@/components/analysis/spending-pie-chart';
import BudgetProgress from '@/components/analysis/budget-progress';
import { subMonths, addMonths, format } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import MonthlyTrendChart from '@/components/analysis/monthly-trend-chart';

export default function AnalysisPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { transactions, loading } = useTransactions();

  const goToPreviousMonth = () => {
    setCurrentDate((prev) => subMonths(prev, 1));
  };
  const goToNextMonth = () => {
    setCurrentDate((prev) => addMonths(prev, 1));
  };

  const filteredTransactions = transactions.filter(
    (t) =>
      t.date.getMonth() === currentDate.getMonth() &&
      t.date.getFullYear() === currentDate.getFullYear()
  );

  const expenseTransactions = filteredTransactions.filter((t) => t.type === 'expense');
  
  const month = currentDate.getMonth() + 1;
  const year = currentDate.getFullYear();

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
            <BudgetProgress transactions={expenseTransactions} month={month} year={year} />
          </CardContent>
        </Card>
      </div>
      <MonthlyTrendChart transactions={transactions} />
    </div>
  );
}
