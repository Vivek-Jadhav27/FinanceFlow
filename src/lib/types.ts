import type { LucideIcon } from 'lucide-react';

export type TransactionType = 'income' | 'expense';

export type Transaction = {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: Date;
  notes?: string;
};

export type Category = {
  id: string;
  name: string;
  icon: string; // Icon name from lucide-react or initial letter
  type: TransactionType | 'all';
  color: string;
  isCustom: boolean;
  budget?: number;
};

export type RecurringTransaction = {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  dayOfMonth: number;
  notes?: string;
  lastGenerated: Date;
};
