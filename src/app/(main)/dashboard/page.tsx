"use client";

import { useState } from "react";
import { useTransactions } from "@/hooks/use-transactions";
import TransactionCalendar from "@/components/dashboard/transaction-calendar";
import RecentTransactions from "@/components/dashboard/recent-transactions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingDown, TrendingUp, XCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";
import { Button } from "@/components/ui/button";
import useFcmToken from "@/hooks/useFcmToken";
import { link } from "fs";
import { Toaster } from "sonner";

export default function DashboardPage() {
  const { transactions, loading } = useTransactions();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const { fcmToken, notificationPermissionStatus } = useFcmToken();
  const monthlyTransactions = transactions.filter((t) => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    return isWithinInterval(t.date, { start: monthStart, end: monthEnd });
  });

  const totalIncome = monthlyTransactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);
  const totalExpenses = monthlyTransactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpenses;

  const displayedTransactions = selectedDate
    ? transactions.filter(
        (t) => t.date.toDateString() === selectedDate.toDateString()
      )
    : transactions;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    if (date) {
      setCurrentMonth(date);
    }
  };

  const handleMonthChange = (month: Date) => {
    setCurrentMonth(month);
    setSelectedDate(undefined); // Clear date selection when changing month
  };

  const handleTestNotification = async () => {
    const response = await fetch("/send-notification", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token: fcmToken,
        title: "Test Notification",
        message: "This is a test notification.",
        link: "/analysis",
      }),
    });

    const data = await response.json();
    console.log("Notification sent successfully:", data);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(totalIncome)}
            </div>
            <p className="text-xs text-muted-foreground">
              for {format(currentMonth, "MMMM yyyy")}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Expenses
            </CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(totalExpenses)}
            </div>
            <p className="text-xs text-muted-foreground">
              for {format(currentMonth, "MMMM yyyy")}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Balance</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-muted-foreground"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-3.314 0-6 2.686-6 6s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6zm0 0V4m0 16v-4m-4-4H4m16 0h-4"
              />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(balance)}</div>
            <p className="text-xs text-muted-foreground">
              for {format(currentMonth, "MMMM yyyy")}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Transaction Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <TransactionCalendar
              transactions={transactions}
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              currentMonth={currentMonth}
              onMonthChange={handleMonthChange}
            />
          </CardContent>
        </Card>
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>
                  {selectedDate
                    ? `Transactions for ${format(selectedDate, "MMM d")}`
                    : "Recent Transactions"}
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  {selectedDate
                    ? `${displayedTransactions.length} transaction(s) on this day.`
                    : `Showing last 10 transactions.`}
                </p>
              </div>
              {selectedDate && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedDate(undefined)}
                >
                  <XCircle className="mr-2 h-4 w-4" />
                  Clear
                </Button>
              )}
            </div>
          </CardHeader>
          <RecentTransactions
            transactions={displayedTransactions}
            showAll={!!selectedDate}
          />
        </Card>
      </div>

      {notificationPermissionStatus === "granted" ? (
        <p>You have granted permission to receive notifications.</p>
      ) : notificationPermissionStatus !== null ? (
        <p>
          You have denied permission to receive notifications. You can change
          this in your browser settings.
        </p>
      ) : null}

      <Button
        disabled={!fcmToken}
        onClick={handleTestNotification}
        className="mt-4"
      >
        Send Test Notification
      </Button>
    </div>
  );
}
