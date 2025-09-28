'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { GoalForm } from './goal-form';

interface AddGoalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export function AddGoalDialog({ open, onOpenChange, children }: AddGoalDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a New Goal</DialogTitle>
          <DialogDescription>
            Set a target and a date to start tracking your savings.
          </DialogDescription>
        </DialogHeader>
        <GoalForm onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
