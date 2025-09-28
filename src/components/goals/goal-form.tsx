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
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { addGoal, updateGoal } from '@/lib/firestore';
import type { Goal } from '@/lib/types';
import { Timestamp } from 'firebase/firestore';

const formSchema = z.object({
  name: z.string().min(1, 'Goal name is required'),
  targetAmount: z.coerce.number().positive('Target amount must be positive'),
  savedAmount: z.coerce.number().optional(),
  targetDate: z.date().min(new Date(), { message: "Target date must be in the future" }),
  category: z.string().optional(),
});

type GoalFormValues = z.infer<typeof formSchema>;

interface GoalFormProps {
  onClose: () => void;
  goal?: Goal;
}

export function GoalForm({ onClose, goal }: GoalFormProps) {
    const { toast } = useToast();
    const isEditing = !!goal;

    const form = useForm<GoalFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: isEditing ? {
            ...goal,
            targetDate: goal.targetDate.toDate(),
        } : {
            name: '',
            targetAmount: undefined,
            savedAmount: 0,
            targetDate: undefined,
            category: '',
        },
    });

  async function onSubmit(values: GoalFormValues) {
    try {
        const goalData: Partial<Goal> = {
            ...values,
            targetDate: Timestamp.fromDate(values.targetDate),
        };

        if (isEditing) {
            await updateGoal(goal.id, goalData);
            toast({ title: 'Goal updated successfully' });
        } else {
            await addGoal(goalData as Omit<Goal, 'id'>);
            toast({ title: 'Goal created successfully' });
        }
        form.reset();
        onClose();
    } catch (error) {
        console.error(error)
        toast({ title: `Error ${isEditing ? 'updating' : 'creating'} goal`, description: `${error}` , variant: 'destructive' });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Goal Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g., New Laptop" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="targetAmount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Target Amount (₹)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="50000" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {isEditing && (
          <FormField
            control={form.control}
            name="savedAmount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Saved Amount (₹)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <FormField
            control={form.control}
            name="targetDate"
            render={({ field }) => (
                <FormItem className="flex flex-col">
                <FormLabel>Target Date</FormLabel>
                <Popover>
                    <PopoverTrigger asChild>
                    <FormControl>
                        <Button
                        variant={'outline'}
                        className={cn(
                            'w-full pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground'
                        )}
                        >
                        {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                    </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date() }
                        initialFocus
                    />
                    </PopoverContent>
                </Popover>
                <FormMessage />
                </FormItem>
            )}
        />
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category (Optional)</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Technology" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          {isEditing ? 'Update Goal' : 'Create Goal'}
        </Button>
      </form>
    </Form>
  );
}
