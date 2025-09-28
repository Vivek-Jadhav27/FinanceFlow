'use client';

import type { Goal } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { useState } from 'react';
import { MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { deleteGoal } from '@/lib/firestore';
import { useToast } from '@/hooks/use-toast';
import { AllocateFundsDialog } from './allocate-funds-dialog';
import { EditGoalDialog } from './edit-goal-dialog';

interface GoalCardProps {
  goal: Goal;
}

export function GoalCard({ goal }: GoalCardProps) {
  const [isAllocateDialogOpen, setIsAllocateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const { toast } = useToast();
  const percentage = (goal.savedAmount / goal.targetAmount) * 100;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const handleDelete = async () => {
    try {
      await deleteGoal(goal.id);
      toast({ title: 'Goal deleted successfully' });
    } catch (error) {
      toast({ title: 'Error deleting goal', variant: 'destructive' });
    }
  };

  const today = new Date();
  // Convert the Firestore Timestamp to a JavaScript Date object.
  const targetDate = goal.targetDate.toDate();

  const monthsRemaining =
    targetDate.getMonth() -
    today.getMonth() +
    12 * (targetDate.getFullYear() - today.getFullYear());

  let monthlySavings = 0;
  if (goal.targetAmount > goal.savedAmount) {
    if (monthsRemaining > 0) {
      monthlySavings = (goal.targetAmount - goal.savedAmount) / monthsRemaining;
    } else if (monthsRemaining === 0) {
      monthlySavings = goal.targetAmount - goal.savedAmount;
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{goal.name}</CardTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <EditGoalDialog goal={goal} open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DropdownMenuItem onSelect={(e) => { e.preventDefault(); setIsEditDialogOpen(true); }}>
                  Edit
                </DropdownMenuItem>
              </EditGoalDialog>
              <DropdownMenuItem onClick={handleDelete} className="text-red-500">
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <CardDescription>Target: {formatCurrency(goal.targetAmount)} by {format(targetDate, 'MMM yyyy')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-sm font-medium">{formatCurrency(goal.savedAmount)}</span>
            <span className="text-sm text-muted-foreground">{percentage.toFixed(0)}%</span>
          </div>
          <Progress value={percentage} />
        </div>
        {monthlySavings > 0 && (
          <p className="text-sm text-muted-foreground italic">
            Save {formatCurrency(monthlySavings)} per month to achieve your goal on time.
          </p>
        )}
      </CardContent>
      <CardFooter>
        <AllocateFundsDialog open={isAllocateDialogOpen} onOpenChange={setIsAllocateDialogOpen} goal={goal}>
          <Button className="w-full" onClick={() => setIsAllocateDialogOpen(true)}>Allocate Funds</Button>
        </AllocateFundsDialog>
      </CardFooter>
    </Card>
  );
}
