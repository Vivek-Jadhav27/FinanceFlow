'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { addRecurringTransaction } from '@/lib/firestore';
import { useCategories } from '@/hooks/use-categories';
import { Skeleton } from '../ui/skeleton';
import { Textarea } from '../ui/textarea';

const formSchema = z.object({
  amount: z.coerce.number().positive('Amount must be positive'),
  type: z.enum(['income', 'expense']),
  category: z.string().min(1, 'Category is required'),
  dayOfMonth: z.coerce.number().int().min(1).max(31, 'Day must be between 1 and 31'),
  notes: z.string().optional(),
});

type RecurringTransactionFormValues = z.infer<typeof formSchema>;

export function RecurringTransactionForm({ onFormSubmit }: { onFormSubmit: () => void }) {
  const { categories, loading: categoriesLoading } = useCategories();

  const form = useForm<RecurringTransactionFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: '' as unknown as number,
      type: 'expense',
      category: '',
      dayOfMonth: 1,
      notes: '',
    },
  });

  const transactionType = form.watch('type');

  async function onSubmit(values: RecurringTransactionFormValues) {
    try {
      await addRecurringTransaction(values);
      toast({
        title: 'Recurring Transaction Added',
        description: 'Your new recurring transaction has been saved.',
      });
      form.reset();
      onFormSubmit();
    } catch (error) {
       toast({
        title: 'Error',
        description: 'There was an error adding your recurring transaction.',
        variant: 'destructive'
      });
    }
  }
  
  const uniqueCategories = Array.from(new Map(categories.map(cat => [cat.name, cat])).values());

  if (categoriesLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Type</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select transaction type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">Income</SelectItem>
                    <SelectItem value="expense">Expense</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Amount</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  {...field}
                  value={field.value ?? ''}
                   onChange={e => field.onChange(e.target.value === '' ? '' : e.target.valueAsNumber)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {uniqueCategories
                    .filter((c) => c.type === transactionType || c.type === 'all')
                    .map((c) => (
                      <SelectItem key={c.id} value={c.name}>
                        {c.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="dayOfMonth"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Day of Month</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min="1"
                  max="31"
                  {...field}
                  value={field.value ?? ''}
                  onChange={e => field.onChange(e.target.value === '' ? '' : e.target.valueAsNumber)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Notes</FormLabel>
              <FormControl>
                <Textarea placeholder="Optional notes (e.g., Monthly Rent)" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          Add Recurring Transaction
        </Button>
      </form>
    </Form>
  );
}
