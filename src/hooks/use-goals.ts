import { useState, useEffect } from 'react';
import { listenToGoals } from '@/lib/firestore';
import type { Goal } from '@/lib/types';
import { useAuth } from '@/context/auth-context';

export function useGoals() {
  const { user } = useAuth();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setGoals([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = listenToGoals((newGoals) => {
      setGoals(newGoals);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  return { goals, loading };
}
