import { auth, db } from "./firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  writeBatch,
  getDocs,
  updateDoc,
  Timestamp,
  where,
} from "firebase/firestore";
import type {
  Category,
  Transaction,
  RecurringTransaction,
  Goal,
} from "./types";
import type { Unsubscribe } from "firebase/firestore";
import { defaultCategories } from "./data";
import { subMonths, isBefore, startOfMonth, setDate, endOfDay } from "date-fns";
import { create } from "domain";

// Transaction Functions
function getTransactionsCollectionRef() {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");
  return collection(db, "users", user.uid, "transactions");
}

function getCategoriesCollectionRef() {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");
  return collection(db, "categories");
}

function getRecurringTransactionsCollectionRef() {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");
  return collection(db, "users", user.uid, "recurringTransactions");
}

export async function addTransaction(
  transaction: Omit<Transaction, "id" | "date"> & { date: Date }
) {
  try {
    const data = {
      ...transaction,
      date: transaction.date.toISOString(),
    };
    await addDoc(getTransactionsCollectionRef(), data);
  } catch (error) {
    console.error("Error adding transaction: ", error);
    throw new Error("Failed to add transaction");
  }
}

export async function updateTransaction(
  id: string,
  transaction: Omit<Transaction, "id">
) {
  try {
    const docRef = doc(getTransactionsCollectionRef(), id);
    const data = {
      ...transaction,
      date: transaction.date.toISOString(),
    };
    await updateDoc(docRef, data);
  } catch (error) {
    console.error("Error updating transaction: ", error);
    throw new Error("Failed to update transaction");
  }
}

export async function deleteTransaction(id: string) {
  try {
    await deleteDoc(doc(getTransactionsCollectionRef(), id));
  } catch (error) {
    console.error("Error deleting transaction: ", error);
    throw new Error("Failed to delete transaction");
  }
}

export async function deleteTransactions(ids: string[]) {
  try {
    const batch = writeBatch(db);
    ids.forEach((id) => {
      const docRef = doc(getTransactionsCollectionRef(), id);
      batch.delete(docRef);
    });
    await batch.commit();
  } catch (error) {
    console.error("Error deleting transactions: ", error);
    throw new Error("Failed to delete transactions");
  }
}

export function listenToTransactions(
  callback: (transactions: Transaction[]) => void
): Unsubscribe | (() => void) {
  const user = auth.currentUser;
  if (!user) {
    callback([]);
    return () => {}; // Return a no-op unsubscribe function
  }

  const q = query(getTransactionsCollectionRef(), orderBy("date", "desc"));

  const unsubscribe = onSnapshot(
    q,
    (querySnapshot) => {
      const transactions: Transaction[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        transactions.push({
          id: doc.id,
          amount: data.amount,
          type: data.type,
          category: data.category,
          date: new Date(data.date),
          notes: data.notes,
        });
      });
      callback(transactions);
    },
    (error) => {
      console.error("Error listening to transactions: ", error);
    }
  );

  return unsubscribe;
}

export async function addCategory(
  category: Omit<Category, "id" | "isCustom" | "createdBy">
) {
  try {
    await addDoc(getCategoriesCollectionRef(), {
      ...category,
      isCustom: true,
      createdBy: auth.currentUser?.uid,
    });
    listenToCategories(() => {});
  } catch (error) {
    console.error("Error adding category: ", error);
    throw new Error("Failed to add category");
  }
}

export async function updateCategory(id: string, data: Partial<Category>) {
  try {
    const docRef = doc(getCategoriesCollectionRef(), id);
    await updateDoc(docRef, data);
  } catch (error) {
    console.error("Error updating category: ", error);
    throw new Error("Failed to update category");
  }
}

export async function deleteCategory(id: string) {
  try {
    await deleteDoc(doc(getCategoriesCollectionRef(), id));
  } catch (error) {
    console.error("Error deleting category: ", error);
    throw new Error("Failed to delete category");
  }
}

export async function listenToCategories(
  callback: (categories: Category[]) => void
): Promise<() => void> {
  const user = auth.currentUser;
  if (!user) {
    callback([]);
    return () => {};
  }

  // Collection reference
  const categoriesRef = getCategoriesCollectionRef();

  // Fetch system categories
  const systemQuery = query(
    categoriesRef,
    where("createdBy", "==", "system"),
  );
  const userQuery = query(
    categoriesRef,
    where("createdBy", "==", user.uid),
  );

  let isCancelled = false;

  async function fetchCategories() {
    try {
      const [systemSnap, userSnap] = await Promise.all([
        getDocs(systemQuery),
        getDocs(userQuery),
      ]);

      if (isCancelled) return;

      const categories: Category[] = [];

      systemSnap.forEach((doc) => {
        const data = doc.data();
        categories.push({
          id: doc.id,
          name: data.name,
          icon: data.icon,
          type: data.type,
          color: data.color,
          isCustom: data.isCustom,
          createdBy: data.createdBy,
        });
      });
      
      console.log("Categories fetched successfully : ", categories);
      userSnap.forEach((doc) => {
        const data = doc.data();
        categories.push({
          id: doc.id,
          name: data.name,
          icon: data.icon,
          type: data.type,
          color: data.color,
          isCustom: data.isCustom,
          createdBy: data.createdBy,
        });
      });

      // Sort final list by name
      // categories.sort((a, b) => a.name.localeCompare(b.name));
      
      callback(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      callback([]);
    }
  }

  // Initial fetch
  fetchCategories();

  // Return a dummy unsubscribe (no real-time listener here)
  return () => {
    isCancelled = true;
  };
}

export async function addRecurringTransaction(
  transaction: Omit<RecurringTransaction, "id" | "lastGenerated">
) {
  try {
    const data = {
      ...transaction,
      // Set lastGenerated to a month ago to ensure it runs on the next check
      lastGenerated: subMonths(new Date(), 1).toISOString(),
    };
    await addDoc(getRecurringTransactionsCollectionRef(), data);
  } catch (error) {
    console.error("Error adding recurring transaction: ", error);
    throw new Error("Failed to add recurring transaction");
  }
}

export async function deleteRecurringTransaction(id: string) {
  try {
    await deleteDoc(doc(getRecurringTransactionsCollectionRef(), id));
  } catch (error) {
    console.error("Error deleting recurring transaction: ", error);
    throw new Error("Failed to delete recurring transaction");
  }
}

export function listenToRecurringTransactions(
  callback: (transactions: RecurringTransaction[]) => void
): Unsubscribe | (() => void) {
  const user = auth.currentUser;
  if (!user) {
    callback([]);
    return () => {};
  }

  const q = query(
    getRecurringTransactionsCollectionRef(),
    orderBy("dayOfMonth")
  );

  const unsubscribe = onSnapshot(
    q,
    (querySnapshot) => {
      const transactions: RecurringTransaction[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        transactions.push({
          id: doc.id,
          amount: data.amount,
          type: data.type,
          category: data.category,
          dayOfMonth: data.dayOfMonth,
          notes: data.notes,
          lastGenerated: new Date(data.lastGenerated),
        });
      });
      callback(transactions);
    },
    (error) => {
      console.error("Error listening to recurring transactions: ", error);
    }
  );
  return unsubscribe;
}

export async function getRecurringTransactions(): Promise<
  RecurringTransaction[]
> {
  const user = auth.currentUser;
  if (!user) return [];

  const q = query(getRecurringTransactionsCollectionRef());
  const querySnapshot = await getDocs(q);

  const transactions: RecurringTransaction[] = [];
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    transactions.push({
      id: doc.id,
      amount: data.amount,
      type: data.type,
      category: data.category,
      dayOfMonth: data.dayOfMonth,
      notes: data.notes,
      lastGenerated: new Date(data.lastGenerated),
    });
  });
  return transactions;
}

export async function updateRecurringTransaction(
  id: string,
  data: Partial<RecurringTransaction>
) {
  try {
    const docRef = doc(getRecurringTransactionsCollectionRef(), id);
    const updateData: any = { ...data };
    if (data.lastGenerated) {
      updateData.lastGenerated = data.lastGenerated.toISOString();
    }
    await updateDoc(docRef, updateData);
  } catch (error) {
    console.error("Error updating recurring transaction: ", error);
    throw new Error("Failed to update recurring transaction");
  }
}

export async function generateDueRecurringTransactions(
  onTransactionGenerated: (message: string) => void
) {
  const user = auth.currentUser;
  if (!user) return;

  const now = new Date();
  const startOfCurrentMonth = startOfMonth(now);
  const recurringRules = await getRecurringTransactions();

  for (const rule of recurringRules) {
    const lastGenerated = rule.lastGenerated;
    // Set the due date for the current month at the end of that day
    const dueDateInMonth = endOfDay(
      setDate(startOfCurrentMonth, rule.dayOfMonth)
    );

    // Check if:
    // 1. The transaction for the current month hasn't been generated yet (lastGenerated is from a previous month).
    // 2. The due date for this month has already passed.
    if (
      isBefore(lastGenerated, startOfCurrentMonth) &&
      isBefore(dueDateInMonth, now)
    ) {
      try {
        await addTransaction({
          amount: rule.amount,
          type: rule.type,
          category: rule.category,
          date: dueDateInMonth,
          notes: `(Recurring) ${rule.notes || rule.category}`,
        });

        // Update the lastGenerated date for the rule to now
        await updateRecurringTransaction(rule.id, { lastGenerated: now });

        onTransactionGenerated(
          `Your recurring transaction for ${rule.category} has been added.`
        );
      } catch (error) {
        console.error("Failed to generate recurring transaction:", error);
        throw new Error(
          `Could not create the transaction for ${rule.category}.`
        );
      }
    }
  }
}

// Goals Functions
function getGoalsCollectionRef() {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");
  return collection(db, "users", user.uid, "goals");
}

export async function addGoal(
  goal: Omit<Goal, "id" | "userId" | "createdAt" | "updatedAt" | "savedAmount">
) {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");

  await addDoc(getGoalsCollectionRef(), {
    ...goal,
    userId: user.uid,
    savedAmount: 0,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
}

export async function updateGoal(
  id: string,
  data: Partial<Omit<Goal, "id" | "userId" | "createdAt">>
) {
  const docRef = doc(getGoalsCollectionRef(), id);
  await updateDoc(docRef, {
    ...data,
    updatedAt: Timestamp.now(),
  });
}

export async function deleteGoal(id: string) {
  await deleteDoc(doc(getGoalsCollectionRef(), id));
}

export function listenToGoals(callback: (goals: Goal[]) => void): Unsubscribe {
  const user = auth.currentUser;
  if (!user) return () => {};

  const q = query(getGoalsCollectionRef(), orderBy("targetDate", "asc"));

  return onSnapshot(q, (querySnapshot) => {
    const goals = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Goal, "id">),
    }));
    callback(goals);
  });
}
