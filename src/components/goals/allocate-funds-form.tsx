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
import { useToast } from '@/hooks/use-toast';
import { updateGoal, addTransaction } from '@/lib/firestore';
import type { Goal } from '@/lib/types';

const formSchema = z.object({
  amount: z.coerce.number().positive('Amount must be positive'),
});

type AllocateFundsFormValues = z.infer<typeof formSchema>;

interface AllocateFundsFormProps {
  goal: Goal;
  onClose: () => void;
}

export function AllocateFundsForm({ goal, onClose }: AllocateFundsFormProps) {
  const { toast } = useToast();

  const form = useForm<AllocateFundsFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: '' as unknown as number,
    },
  });

  async function onSubmit(values: AllocateFundsFormValues) {
    try {
      const newSavedAmount = goal.savedAmount + values.amount;
      if (newSavedAmount > goal.targetAmount) {
        toast({
          title: 'Amount exceeds target',
          description: `You cannot save more than the target amount of ${goal.targetAmount}`,
          variant: 'destructive',
        });
        return;
      }

      // Create a transaction for this allocation
      await addTransaction({
        amount: values.amount,
        type: 'expense',
        category: `Goal: ${goal.name}`,
        notes: `Allocated to goal: ${goal.name}`,
        date: new Date(),
      });

      // Update the goal's saved amount
      await updateGoal(goal.id, { savedAmount: newSavedAmount });

      toast({ title: 'Funds allocated successfully' });
      form.reset();
      onClose();
    } catch (error) {
      toast({ title: 'Error allocating funds', variant: 'destructive' });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Amount to Allocate (₹)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="1000" {...field} onChange={e => field.onChange(e.target.value === '' ? '' : e.target.valueAsNumber)} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">Allocate</Button>
      </form>
    </Form>
  );
}
