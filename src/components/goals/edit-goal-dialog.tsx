'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { GoalForm } from './goal-form';
import type { Goal } from '@/lib/types';

interface EditGoalDialogProps {
  goal: Goal;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function EditGoalDialog({
  goal,
  open,
  onOpenChange,
  children,
}: EditGoalDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Goal</DialogTitle>
          <DialogDescription>
            Update the details of your financial goal.
          </DialogDescription>
        </DialogHeader>
        <GoalForm
          goal={goal}
          onClose={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}