'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { RecurringTransactionForm } from './recurring-transaction-form';

export function AddRecurringTransactionDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Recurring Transaction</DialogTitle>
          <DialogDescription>
            Set up an automated monthly income or expense.
          </DialogDescription>
        </DialogHeader>
        <RecurringTransactionForm onFormSubmit={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
