'use client';

import { useGoals } from '@/hooks/use-goals';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { GoalList } from '@/components/goals/goal-list';
import { useState } from 'react';
import { AddGoalDialog } from '@/components/goals/add-goal-dialog';

export default function GoalsPage() {
  const { goals, loading } = useGoals();
  const [isAddGoalDialogOpen, setIsAddGoalDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Saving Goals</h1>
        <AddGoalDialog open={isAddGoalDialogOpen} onOpenChange={setIsAddGoalDialogOpen}>
          <Button onClick={() => setIsAddGoalDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Goal
          </Button>
        </AddGoalDialog>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-40 rounded-lg" />
          <Skeleton className="h-40 rounded-lg" />
          <Skeleton className="h-40 rounded-lg" />
        </div>
      ) : (
        <GoalList goals={goals} />
      )}
    </div>
  );
}
