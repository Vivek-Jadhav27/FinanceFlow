import { Timestamp } from 'firebase/firestore';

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
  createdBy?: string;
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

export type Budget = {
    id: string; // Composite key of year-month-categoryId
    year: number;
    month: number; // 1-12
    categoryId: string;
    amount: number;
};


export interface Goal {
  id: string;
  userId: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  targetDate: Timestamp;
  category?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}