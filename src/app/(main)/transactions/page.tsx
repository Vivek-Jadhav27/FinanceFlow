'use client';

import { useTransactions } from '@/hooks/use-transactions';
import { columns } from './columns';
import { DataTable } from './data-table';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function TransactionsPage() {
  const { transactions, loading } = useTransactions();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Transactions</CardTitle>
          <CardDescription>
            View and manage all your transactions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <DataTable columns={columns} data={transactions} />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
