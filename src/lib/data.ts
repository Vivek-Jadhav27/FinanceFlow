import {
  Car,
  BadgePercent,
  Landmark,
  Home,
  Utensils,
  Smile,
  Package,
  MoreHorizontal,
} from 'lucide-react';
import type { Category, Transaction } from './types';

export const defaultCategories: Omit<Category, 'id' | 'isCustom'>[] = [
  { name: 'Rent', icon: 'Home', type: 'expense', color: 'hsl(var(--chart-1))' },
  { name: 'Food', icon: 'Utensils', type: 'expense', color: 'hsl(var(--chart-2))' },
  { name: 'Transportation', icon: 'Car', type: 'expense', color: 'hsl(var(--chart-3))' },
  { name: 'Enjoyment', icon: 'Smile', type: 'expense', color: 'hsl(var(--chart-4))' },
  { name: 'Miscellaneous', icon: 'Package', type: 'expense', color: 'hsl(var(--chart-5))' },
  { name: 'Other', icon: 'MoreHorizontal', type: 'all', color: 'hsl(var(--muted))' },
  { name: 'Salary', icon: 'Landmark', type: 'income', color: 'hsl(var(--chart-1))' },
  { name: 'Cashback', icon: 'BadgePercent', type: 'income', color: 'hsl(var(--chart-2))' },
];

export const transactions: Transaction[] = [];

// Helper function to get a Lucide icon component by name
const iconMap: { [key: string]: React.ElementType } = {
  Car,
  BadgePercent,
  Landmark,
  Home,
  Utensils,
  Smile,
  Package,
  MoreHorizontal,
};

export function getIconForCategory(iconName: string): React.ElementType {
  return iconMap[iconName] || MoreHorizontal;
};
