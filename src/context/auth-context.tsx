'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { app, db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import { doc, setDoc } from 'firebase/firestore';
import { addInitialCategories, generateDueRecurringTransactions } from '@/lib/firestore';
import { useToast } from '@/hooks/use-toast';

const auth = getAuth(app);

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signup: (email: string, password: string, name: string) => Promise<any>;
  login: (email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signup: async () => {},
  login: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        try {
          // Check for and generate any due recurring transactions when the user logs in
          await generateDueRecurringTransactions((message) => {
            toast({
              title: 'Recurring Transaction Generated',
              description: message,
            });
          });
        } catch (error) {
          console.error('Failed to process recurring transactions on login:', error);
          toast({
            variant: 'destructive',
            title: 'Recurring Transaction Error',
            description: 'Could not process all recurring transactions.',
          });
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [toast]);

  const signup = async (email: string, password: string, name: string) => {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const userId = userCredential.user.uid;
    await updateProfile(userCredential.user, { displayName: name });
    
    // Create a document for the user in the 'users' collection
    await setDoc(doc(db, 'users', userId), {
      name: name,
      email: email,
    });

    // Add default categories for the new user
    await addInitialCategories(userId);

    // Manually update the user state because onAuthStateChanged might be slow
    setUser({ ...userCredential.user, displayName: name });
    return userCredential;
  };

  const login = (email: string, password: string) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    return signOut(auth);
  };

  const value = {
    user,
    loading,
    signup,
    login,
    logout,
  };

  if (loading) {
    return (
       <div className="flex h-screen w-screen items-center justify-center">
        <div className="w-full max-w-md space-y-4">
            <Skeleton className="h-28" />
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  return useContext(AuthContext);
};
