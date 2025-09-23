'use client';

import * as React from 'react';
import { DayPicker } from 'react-day-picker';
import { cn } from '@/lib/utils';
import type { Transaction } from '@/lib/types';

type TransactionCalendarProps = {
  transactions: Transaction[];
  selectedDate: Date | undefined;
  onDateSelect: (date: Date | undefined) => void;
  currentMonth: Date;
  onMonthChange: (month: Date) => void;
};

export default function TransactionCalendar({
  transactions,
  selectedDate,
  onDateSelect,
  currentMonth,
  onMonthChange,
}: TransactionCalendarProps) {
  const transactionsByDate = React.useMemo(() => {
    const map = new Map<string, { income: number; expense: number }>();
    transactions.forEach((t) => {
      const dateKey = t.date.toDateString();
      if (!map.has(dateKey)) {
        map.set(dateKey, { income: 0, expense: 0 });
      }
      const entry = map.get(dateKey)!;
      if (t.type === 'income') {
        entry.income += t.amount;
      } else {
        entry.expense += t.amount;
      }
    });
    return map;
  }, [transactions]);

  const renderDay = (day: Date) => {
    const dateKey = day.toDateString();
    const dailySummary = transactionsByDate.get(dateKey);

    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center">
        <span>{day.getDate()}</span>
        {dailySummary && (
          <div className="absolute bottom-1 flex gap-1">
            {dailySummary.income > 0 && <div className="h-1.5 w-1.5 rounded-full bg-green-500" />}
            {dailySummary.expense > 0 && <div className="h-1.5 w-1.5 rounded-full bg-red-500" />}
          </div>
        )}
      </div>
    );
  };
  
  return (
    <DayPicker
      mode="single"
      selected={selectedDate}
      onSelect={onDateSelect}
      month={currentMonth}
      onMonthChange={onMonthChange}
      showOutsideDays
      className="p-0"
      classNames={{
        months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
        month: 'space-y-4 w-full',
        caption: 'flex justify-center pt-1 relative items-center',
        caption_label: 'text-sm font-medium',
        nav: 'space-x-1 flex items-center',
        nav_button: 'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100',
        nav_button_previous: 'absolute left-1',
        nav_button_next: 'absolute right-1',
        table: 'w-full border-collapse space-y-1',
        head_row: 'flex',
        head_cell: 'text-muted-foreground rounded-md w-full font-normal text-[0.8rem]',
        row: 'flex w-full mt-2',
        cell: 'h-14 w-full text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20',
        day: 'h-14 w-full p-0 font-normal aria-selected:opacity-100 rounded-md hover:bg-accent focus:bg-accent focus:outline-none',
        day_selected:
          'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground',
        day_today: 'bg-accent text-accent-foreground',
        day_outside: 'text-muted-foreground opacity-50',
        day_disabled: 'text-muted-foreground opacity-50',
        day_range_middle: 'aria-selected:bg-accent aria-selected:text-accent-foreground',
        day_hidden: 'invisible',
      }}
      components={{
        DayContent: ({ date }) => renderDay(date as Date),
      }}
    />
  );
}
