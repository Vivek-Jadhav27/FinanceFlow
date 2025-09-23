'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { TransactionForm } from './transaction-form';
import type { ReactNode } from 'react';
import { useState } from 'react';

export function AddTransactionDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Transaction</DialogTitle>
          <DialogDescription>
            Add a new income or expense to your account.
          </DialogDescription>
        </DialogHeader>
        <TransactionForm onFormSubmit={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
