'use client';

import type { Goal } from '@/lib/types';
import { GoalCard } from './goal-card';

interface GoalListProps {
  goals: Goal[];
}

export function GoalList({ goals }: GoalListProps) {
  if (goals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700 p-12 text-center">
        <h2 className="text-xl font-medium">No goals yet!</h2>
        <p className="text-sm text-muted-foreground mt-2">Add a new goal to start saving for your dreams.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {goals.map((goal) => (
        <GoalCard key={goal.id} goal={goal} />
      ))}
    </div>
  );
}
