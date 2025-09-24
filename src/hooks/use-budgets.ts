'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/auth-context';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Budget } from '@/lib/types';

export function useBudgets(year: number, month: number) {
  const { user } = useAuth();
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setBudgets([]);
      setLoading(false);
      return;
    }

    const budgetsRef = collection(db, 'users', user.uid, 'budgets');
    const q = query(budgetsRef, where('year', '==', year), where('month', '==', month));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const budgetsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Budget));
      setBudgets(budgetsData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching budgets: ", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, year, month]);

  return { budgets, loading };
}
