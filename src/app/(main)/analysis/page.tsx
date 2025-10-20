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
  
  const month = currentDate.getMonth() + 1;
  const year = currentDate.getFullYear();

  const filteredTransactions = transactions.filter(t => {
    const transactionDate = new Date(t.date);
    return transactionDate.getFullYear() === year && transactionDate.getMonth() + 1 === month;
  });

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="lg:col-span-3">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Monthly Trend</CardTitle>
                    <CardDescription>Income vs. Expense</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                <Button onClick={goToPreviousMonth} size="icon" variant="outline">
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="w-32 text-center font-semibold">
                    {format(currentDate, 'MMMM yyyy')}
                </span>
                <Button onClick={goToNextMonth} size="icon" variant="outline">
                    <ChevronRight className="h-4 w-4" />
                </Button>
                </div>
            </div>
          </CardHeader>
          <CardContent>
          {loading ? (
              <Skeleton className="h-[350px] w-full" />
            ) : (
              <MonthlyTrendChart transactions={transactions} />
            )}
          </CardContent>
        </Card>
      </div>
      
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Spending by Category</CardTitle>
          <CardDescription>A breakdown of your spending for {format(currentDate, 'MMMM')}.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
              <Skeleton className="h-[350px] w-full" />
            ) : (
              <SpendingPieChart transactions={filteredTransactions} />
            )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Budget Progress</CardTitle>
          <CardDescription>How you&apos;re doing against your budget for {format(currentDate, 'MMMM')}.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-1/3" />
            </div>
          ) : (
            <BudgetProgress 
                transactions={filteredTransactions}
                month={month}
                year={year}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
