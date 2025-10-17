'use client';

import { useCategories } from '@/hooks/use-categories';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash } from 'lucide-react';
import { getIconForCategory } from '@/lib/data';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { deleteCategory } from '@/lib/firestore';
import { toast } from '@/hooks/use-toast';
import { AddCategoryDialog } from './add-category-dialog';

export default function CategoryManager() {
  const { categories, loading } = useCategories();

  const handleDelete = async (id: string) => {
    try {
      await deleteCategory(id);
      toast({ title: 'Category deleted successfully' });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Failed to delete category' });
    }
  };

  const uniqueCategories = Array.from(new Map(categories.map(cat => [cat.name, cat])).values());

  const renderCategoryList = (title: string, list: typeof categories) => (
    <div>
      <h4 className="mb-2 text-lg font-semibold">{title}</h4>
      <div className="space-y-2">
        {list.map((c) => {
          const Icon = getIconForCategory(c.icon);
          return (
            <div
              key={c.id}
              className="flex items-center justify-between rounded-md border p-3"
            >
              <div className="flex flex-1 items-center gap-3">
                <Icon className="h-5 w-5 text-muted-foreground" />
                <span className="flex-1">{c.name}</span>
              </div>
              <div className="flex items-center gap-2">
                {c.isCustom && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Trash className="h-4 w-4 text-red-500" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete your
                          custom category.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(c.id)}>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Categories</CardTitle>
          <CardDescription>
            Manage your transaction categories.
          </CardDescription>
        </div>
        <AddCategoryDialog>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Category
          </Button>
        </AddCategoryDialog>
      </CardHeader>
      <CardContent className="space-y-6">
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {renderCategoryList(
              'Expenses',
              uniqueCategories.filter((c) => c.type === 'expense' || c.type === 'all')
            )}
            {renderCategoryList(
              'Income',
              uniqueCategories.filter((c) => c.type === 'income')
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
