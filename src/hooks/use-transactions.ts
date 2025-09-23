import { useState, useEffect } from 'react';
import { listenToTransactions } from '@/lib/firestore';
import type { Transaction } from '@/lib/types';
import { useAuth } from '@/context/auth-context';

export function useTransactions() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      setTransactions([]);
      return;
    }

    setLoading(true);
    const unsubscribe = listenToTransactions((newTransactions) => {
      setTransactions(newTransactions);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  return { transactions, loading };
}
