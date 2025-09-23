'use client';

import type { Transaction } from '@/lib/types';
import {
  CardContent,
} from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCategories } from '@/hooks/use-categories';
import { getIconForCategory } from '@/lib/data';
import { Skeleton } from '../ui/skeleton';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

export default function RecentTransactions({
  transactions,
  showAll = false
}: {
  transactions: Transaction[];
  showAll?: boolean;
}) {
  const { categories, loading } = useCategories();

  const recent = showAll 
    ? [...transactions].sort((a, b) => b.date.getTime() - a.date.getTime())
    : [...transactions].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 10);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const getCategoryIcon = (categoryName: string) => {
    const category = categories.find((c) => c.name === categoryName);
    if (!category) return null;
    const Icon = getIconForCategory(category.icon);
    return <Icon className="h-4 w-4" />;
  };

  if (loading) {
     return (
      <CardContent>
        <div className="space-y-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center">
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="ml-4 space-y-1">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-32" />
              </div>
              <Skeleton className="ml-auto h-5 w-16" />
            </div>
          ))}
        </div>
      </CardContent>
    );
  }

  return (
    <CardContent>
      <ScrollArea className="h-[350px]">
        <div className="space-y-6">
           {recent.length === 0 && (
            <div className="flex h-[350px] items-center justify-center">
              <p className="text-muted-foreground">No transactions to display.</p>
            </div>
          )}
          {recent.map((t) => (
            <div key={t.id} className="flex items-center">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-primary/10 text-primary">
                  {getCategoryIcon(t.category) || t.category.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{t.category}</p>
                <p className="text-sm text-muted-foreground">
                   {showAll ? format(t.date, 'MMM d, yyyy') : (t.notes || 'No notes')}
                </p>
              </div>
               <Badge
                variant={t.type === 'income' ? 'default' : 'secondary'}
                className={cn(
                  'ml-auto',
                  t.type === 'income'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                )}
              >
                {t.type === 'income' ? '+' : '-'}
                {formatCurrency(t.amount)}
              </Badge>
            </div>
          ))}
        </div>
      </ScrollArea>
    </CardContent>
  );
}
