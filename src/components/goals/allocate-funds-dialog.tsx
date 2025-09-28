'use client';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import type { Goal } from '@/lib/types';
import { AllocateFundsForm } from './allocate-funds-form';

interface AllocateFundsDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    goal: Goal;
    children: React.ReactNode;
}

export function AllocateFundsDialog({ open, onOpenChange, goal, children }: AllocateFundsDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Allocate Funds to {goal.name}</DialogTitle>
                    <DialogDescription>
                        How much would you like to add to this goal?
                    </DialogDescription>
                </DialogHeader>
                <AllocateFundsForm goal={goal} onClose={() => onOpenChange(false)} />
            </DialogContent>
        </Dialog>
    );
}
