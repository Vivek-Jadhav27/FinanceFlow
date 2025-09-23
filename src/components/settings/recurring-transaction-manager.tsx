'use client';

import { useRecurringTransactions } from '@/hooks/use-recurring-transactions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { PlusCircle, Repeat, Trash } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { deleteRecurringTransaction } from '@/lib/firestore';
import { toast } from '@/hooks/use-toast';
import { AddRecurringTransactionDialog } from './add-recurring-transaction-dialog';
import { Badge } from '../ui/badge';
import { getIconForCategory } from '@/lib/data';
import { useCategories } from '@/hooks/use-categories';

export default function RecurringTransactionManager() {
  const { recurringTransactions, loading } = useRecurringTransactions();
  const { categories } = useCategories();

  const handleDelete = async (id: string) => {
    try {
      await deleteRecurringTransaction(id);
      toast({ title: 'Recurring transaction deleted successfully' });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Failed to delete recurring transaction' });
    }
  };
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };
  
  const getCategoryIcon = (categoryName: string) => {
    const category = categories.find((c) => c.name === categoryName);
    if (!category) return Repeat;
    return getIconForCategory(category.icon);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recurring Transactions</CardTitle>
          <CardDescription>Manage your automated monthly transactions.</CardDescription>
        </div>
        <AddRecurringTransactionDialog>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Recurring
          </Button>
        </AddRecurringTransactionDialog>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading ? (
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
          </div>
        ) : recurringTransactions.length === 0 ? (
          <p className="text-center text-muted-foreground">No recurring transactions set up yet.</p>
        ) : (
          <div className="space-y-2">
            {recurringTransactions.map((t) => {
               const Icon = getCategoryIcon(t.category);
               return (
                <div key={t.id} className="flex items-center justify-between rounded-md border p-3">
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-semibold">{t.category}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(t.amount)} on day {t.dayOfMonth} of the month
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                     <Badge variant={t.type === 'income' ? 'default' : 'secondary'} className={t.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {t.type}
                    </Badge>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Trash className="h-4 w-4 text-red-500" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete this recurring transaction rule.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(t.id)}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
