'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { TransactionForm } from './transaction-form';
import type { Transaction } from '@/lib/types';

interface EditTransactionDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  transaction: Transaction;
}

export function EditTransactionDialog({
  isOpen,
  setIsOpen,
  transaction,
}: EditTransactionDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Transaction</DialogTitle>
          <DialogDescription>
            Make changes to your transaction here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <TransactionForm
          onFormSubmit={() => setIsOpen(false)}
          transaction={transaction}
        />
      </DialogContent>
    </Dialog>
  );
}
