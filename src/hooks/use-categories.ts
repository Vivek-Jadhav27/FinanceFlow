import { useState, useEffect } from "react";
import { listenToCategories } from "@/lib/firestore";
import type { Category } from "@/lib/types";
import { useAuth } from "@/context/auth-context";

export function useCategories() {
  const { user } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setCategories([]);
      setLoading(false);
      return;
    }

    let unsubscribe: () => void = () => {};

    setLoading(true);

    async function fetchCategories() {
      try {
        // Await the async function to get the unsubscribe callback
        unsubscribe = await listenToCategories((newCategories) => {
          setCategories(newCategories);
          setLoading(false);
        });
      } catch (error) {
        console.error("Failed to fetch categories:", error);
        setCategories([]);
        setLoading(false);
      }
    }

    fetchCategories();

    return () => {
      unsubscribe(); // cleanup
    };
  }, [user]);

  return { categories, loading };
}
