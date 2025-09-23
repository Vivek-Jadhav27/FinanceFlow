import { useState, useEffect } from 'react';
import { listenToCategories } from '@/lib/firestore';
import type { Category } from '@/lib/types';
import { useAuth } from '@/context/auth-context';

export function useCategories() {
  const { user } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      setCategories([]);
      return;
    }

    setLoading(true);
    const unsubscribe = listenToCategories((newCategories) => {
      setCategories(newCategories);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  return { categories, loading };
}
