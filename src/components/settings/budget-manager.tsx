'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCategories } from '@/hooks/use-categories';
import type { Budget, Category } from '@/lib/types';
import { useAuth } from '@/context/auth-context';
import { collection, doc, writeBatch } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from 'sonner';
import { useBudgets } from '@/hooks/use-budgets';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTransactions } from '@/hooks/use-transactions';

export default function BudgetManager() {
  const { user } = useAuth();
  const { categories } = useCategories();
  const [month, setMonth] = React.useState(new Date().getMonth() + 1);
  const [year, setYear] = React.useState(new Date().getFullYear());
  const { budgets, loading: budgetsLoading } = useBudgets(year, month);
  const { transactions } = useTransactions();
  const [budgetValues, setBudgetValues] = React.useState<Record<string, number>>({});
  const [isSuccessAlertOpen, setIsSuccessAlertOpen] = React.useState(false);
  
  const uniqueCategories = Array.from(new Map(categories.map(cat => [cat.name, cat])).values());
  const expenseCategories = uniqueCategories.filter(c => c.type === 'expense' || c.type === 'all');
  
  const totalIncome = React.useMemo(() => {
    return transactions
      .filter(t => t.date.getFullYear() === year && t.date.getMonth() + 1 === month && t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
  }, [transactions, year, month]);

  const totalBudgeted = React.useMemo(() => {
    return Object.values(budgetValues).reduce((acc, amount) => acc + (amount || 0), 0);
  }, [budgetValues]);

  const availableForBudgeting = totalIncome - totalBudgeted;

  React.useEffect(() => {
    if (budgets.length > 0) {
      const newBudgetValues: Record<string, number> = {};
      budgets.forEach(budget => {
        newBudgetValues[budget.categoryId] = budget.amount;
      });
      setBudgetValues(newBudgetValues);
    } else {
        setBudgetValues({});
    }
  }, [budgets]);

  const handleBudgetChange = (categoryId: string, value: string) => {
    setBudgetValues(prev => ({ ...prev, [categoryId]: Number(value) }));
  };

  const handleSaveBudgets = async () => {
    if (!user) return;

    const batch = writeBatch(db);
    const budgetsRef = collection(db, 'users', user.uid, 'budgets');

    Object.entries(budgetValues).forEach(([categoryId, amount]) => {
      if (amount >= 0) {
        const budgetDocRef = doc(budgetsRef, `${year}-${month}-${categoryId}`);
        const budgetData: Budget = { id: `${year}-${month}-${categoryId}`, year, month, categoryId, amount };
        batch.set(budgetDocRef, budgetData, { merge: true });
      }
    });

    try {
      await batch.commit();
      setIsSuccessAlertOpen(true);
    } catch (error) {
      console.error('Error saving budgets: ', error);
      toast.error('Failed to save budgets.');
    }
  };

  const months = [
    { value: 1, label: 'January' }, { value: 2, label: 'February' }, { value: 3, label: 'March' },
    { value: 4, label: 'April' }, { value: 5, label: 'May' }, { value: 6, label: 'June' },
    { value: 7, label: 'July' }, { value: 8, label: 'August' }, { value: 9, label: 'September' },
    { value: 10, label: 'October' }, { value: 11, label: 'November' }, { value: 12, label: 'December' },
  ];

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  return (
    <Card>
        <AlertDialog open={isSuccessAlertOpen} onOpenChange={setIsSuccessAlertOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Success!</AlertDialogTitle>
                <AlertDialogDescription>
                    Your budgets have been saved successfully.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogAction onClick={() => setIsSuccessAlertOpen(false)}>OK</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
      <CardHeader>
        <CardTitle>Monthly Budgets</CardTitle>
        <CardDescription>
          Set your spending budgets for each category on a monthly basis.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-4">
            <Select value={String(month)} onValueChange={(value) => setMonth(Number(value))}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                    {months.map(m => <SelectItem key={m.value} value={String(m.value)}>{m.label}</SelectItem>)}
                </SelectContent>
            </Select>
            <Select value={String(year)} onValueChange={(value) => setYear(Number(value))}>
                <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                    {years.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
                </SelectContent>
            </Select>
        </div>
        
        <div className="space-y-2 rounded-lg border p-4">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total Income</span>
            <span className="font-medium">{formatCurrency(totalIncome)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total Budgeted</span>
            <span className="font-medium">{formatCurrency(totalBudgeted)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Available for Budgeting</span>
            <span className={`font-medium ${availableForBudgeting < 0 ? 'text-red-500' : ''}`}>{formatCurrency(availableForBudgeting)}</span>
          </div>
        </div>
        
        <div className="space-y-2">
          {expenseCategories.map((category: Category) => (
            <div key={category.id} className="flex items-center justify-between">
              <Label htmlFor={`budget-${category.id}`}>{category.name}</Label>
              <Input
                id={`budget-${category.id}`}
                type="number"
                value={budgetValues[category.id] || ''}
                onChange={(e) => handleBudgetChange(category.id, e.target.value)}
                className="w-32"
                placeholder="Enter budget"
              />
            </div>
          ))}
        </div>
        <Button onClick={handleSaveBudgets} disabled={budgetsLoading}>Save Budgets</Button>
      </CardContent>
    </Card>
  );
}
