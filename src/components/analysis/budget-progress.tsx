'use client';

import { useCategories } from '@/hooks/use-categories';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { useMemo } from 'react';
import type { Transaction } from '@/lib/types';
import { getIconForCategory } from '@/lib/data';

interface BudgetProgressProps {
  transactions: Transaction[];
}

export default function BudgetProgress({ transactions }: BudgetProgressProps) {
  const { categories, loading } = useCategories();

  const expenseCategoriesWithBudget = useMemo(() => {
    return categories.filter((c) => c.type === 'expense' && c.budget && c.budget > 0);
  }, [categories]);

  const spendingByCategory = useMemo(() => {
    const spendingMap = new Map<string, number>();
    transactions.forEach((t) => {
      spendingMap.set(t.category, (spendingMap.get(t.category) || 0) + t.amount);
    });
    return spendingMap;
  }, [transactions]);
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  if (loading) {
    return (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          ))}
        </div>
    );
  }
  
  if (expenseCategoriesWithBudget.length === 0) {
    return (
      <div className="flex h-[350px] items-center justify-center text-center text-muted-foreground">
        No budgets set for this month.
        <br />
        You can set budgets for your expense categories in the Settings page.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {expenseCategoriesWithBudget.map((category) => {
        const spent = spendingByCategory.get(category.name) || 0;
        const budget = category.budget!;
        const progress = Math.min((spent / budget) * 100, 100);
        const Icon = getIconForCategory(category.icon);
        
        let progressColor = 'bg-primary';
        if (progress > 90) progressColor = 'bg-destructive';
        else if (progress > 75) progressColor = 'bg-yellow-500';

        return (
          <div key={category.id}>
            <div className="mb-1 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{category.name}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {formatCurrency(spent)} / {formatCurrency(budget)}
              </span>
            </div>
            <Progress value={progress} className="h-2" indicatorClassName={progressColor} />
          </div>
        );
      })}
    </div>
  );
}
