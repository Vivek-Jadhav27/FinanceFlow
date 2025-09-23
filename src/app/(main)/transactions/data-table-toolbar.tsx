'use client';

import { Table } from '@tanstack/react-table';
import { PlusCircle, Trash, X, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTableViewOptions } from './data-table-view-options';
import { AddTransactionDialog } from '@/components/transactions/add-transaction-dialog';
import { DataTableFacetedFilter } from './data-table-faceted-filter';
import { useCategories } from '@/hooks/use-categories';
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
import { deleteTransactions } from '@/lib/firestore';
import { toast } from '@/hooks/use-toast';
import type { Transaction } from '@/lib/types';
import { format } from 'date-fns';


interface DataTableToolbarProps<TData extends { id: string }> {
  table: Table<TData>;
}

const transactionTypes = [
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
];

function convertToCSV(data: any[], columns: {key: keyof Transaction, label: string}[]) {
  const header = columns.map(c => c.label).join(',');
  const rows = data.map(row => {
    return columns.map(col => {
      let value = row[col.key];
      if (value instanceof Date) {
        value = format(value, 'yyyy-MM-dd');
      }
      const stringValue = String(value ?? '').replace(/"/g, '""');
      return `"${stringValue}"`;
    }).join(',');
  });
  return [header, ...rows].join('\n');
}

function downloadCSV(csvString: string, filename: string) {
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
}


export function DataTableToolbar<TData extends Transaction>({
  table,
}: DataTableToolbarProps<TData>) {
  const { categories } = useCategories();
  const isFiltered = table.getState().columnFilters.length > 0;
  
  const categoryOptions = categories.map(c => ({ value: c.name, label: c.name }));

  const handleDeleteSelected = async () => {
    const selectedIds = table.getFilteredSelectedRowModel().rows.map(row => row.original.id);
    try {
      await deleteTransactions(selectedIds);
      toast({
        title: `${selectedIds.length} transaction(s) deleted`,
        description: 'The selected transactions have been successfully deleted.',
      });
      table.resetRowSelection();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete selected transactions.',
      });
    }
  }

  const handleExport = () => {
    const dataToExport = table.getFilteredRowModel().rows.map(row => row.original);
    const columnsToExport: {key: keyof Transaction, label: string}[] = [
      { key: 'date', label: 'Date' },
      { key: 'category', label: 'Category' },
      { key: 'amount', label: 'Amount' },
      { key: 'type', label: 'Type' },
      { key: 'notes', label: 'Notes' },
    ];
    const csv = convertToCSV(dataToExport, columnsToExport);
    downloadCSV(csv, `transactions-${new Date().toISOString().split('T')[0]}.csv`);
     toast({
        title: 'Export successful',
        description: 'Your transactions have been exported to CSV.',
      });
  }

  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex w-full flex-wrap items-center gap-2">
        <Input
          placeholder="Filter by notes..."
          value={(table.getColumn('notes')?.getFilterValue() as string) ?? ''}
          onChange={(event) =>
            table.getColumn('notes')?.setFilterValue(event.target.value)
          }
          className="h-8 w-full sm:w-auto sm:flex-1 md:w-[150px] lg:w-[250px]"
        />
        {table.getColumn('category') && (
          <DataTableFacetedFilter
            column={table.getColumn('category')}
            title="Category"
            options={categoryOptions}
          />
        )}
        {table.getColumn('type') && (
          <DataTableFacetedFilter
            column={table.getColumn('type')}
            title="Type"
            options={transactionTypes}
          />
        )}
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            Reset
            <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex w-full shrink-0 items-center justify-start space-x-2 sm:w-auto sm:justify-end">
        {table.getFilteredSelectedRowModel().rows.length > 0 && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                size="sm"
                className="h-8"
              >
                <Trash className="mr-2 h-4 w-4" />
                <span className='hidden sm:inline'>Delete ({table.getFilteredSelectedRowModel().rows.length})</span>
                <span className='sm:hidden'>({table.getFilteredSelectedRowModel().rows.length})</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the selected
                  transactions from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteSelected} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
        <Button size="sm" className="h-8" variant="outline" onClick={handleExport}>
          <Download className="mr-2 h-4 w-4" />
          <span className='hidden sm:inline'>Export</span>
        </Button>
        <AddTransactionDialog>
          <Button size="sm" className="h-8">
            <PlusCircle className="mr-2 h-4 w-4" />
            <span className='hidden sm:inline'>Add</span>
          </Button>
        </AddTransactionDialog>
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
