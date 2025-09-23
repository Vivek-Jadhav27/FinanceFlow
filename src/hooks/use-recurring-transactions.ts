'use client';

import { useState, useEffect } from 'react';
import { listenToRecurringTransactions } from '@/lib/firestore';
import type { RecurringTransaction } from '@/lib/types';
import { useAuth } from '@/context/auth-context';

// This hook is now only responsible for listening to the list of 
// recurring transactions for display and management in the settings.
// The generation logic has been moved to the AuthProvider.
export function useRecurringTransactions() {
  const { user } = useAuth();
  const [recurringTransactions, setRecurringTransactions] = useState<RecurringTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      setRecurringTransactions([]);
      return;
    }

    setLoading(true);
    const unsubscribe = listenToRecurringTransactions((newRecurring) => {
      setRecurringTransactions(newRecurring);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  return { recurringTransactions, loading };
}
