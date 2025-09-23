'use client';

import * as React from 'react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Pie, PieChart as RechartsPieChart, Cell } from 'recharts';
import type { Transaction } from '@/lib/types';
import type { ChartConfig } from '@/components/ui/chart';
import { useCategories } from '@/hooks/use-categories';
import { getIconForCategory } from '@/lib/data';
import { Skeleton } from '../ui/skeleton';

type SpendingPieChartProps = {
  transactions: Transaction[];
};

export default function SpendingPieChart({ transactions }: SpendingPieChartProps) {
  const { categories, loading } = useCategories();

  const chartData = React.useMemo(() => {
    if (loading) return [];
    const dataMap = new Map<string, number>();
    transactions.forEach((t) => {
      dataMap.set(t.category, (dataMap.get(t.category) || 0) + t.amount);
    });
    return Array.from(dataMap.entries()).map(([categoryName, amount]) => {
      const categoryInfo = categories.find((c) => c.name === categoryName);
      return {
        category: categoryName,
        amount,
        fill: categoryInfo?.color || 'hsl(var(--muted))',
      };
    });
  }, [transactions, categories, loading]);

  const chartConfig = React.useMemo(() => {
    if (loading) return {};
    const config: ChartConfig = {};
    chartData.forEach((item) => {
      const categoryInfo = categories.find((c) => c.name === item.category);
      if (categoryInfo) {
        config[item.category] = {
          label: item.category,
          icon: getIconForCategory(categoryInfo.icon),
          color: item.fill,
        };
      }
    });
    return config;
  }, [chartData, categories, loading]);

  const totalAmount = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.amount, 0);
  }, [chartData]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };
  
  if (loading) {
    return <Skeleton className="h-[350px] w-full" />;
  }
  
  if (chartData.length === 0) {
    return (
      <div className="flex h-[350px] items-center justify-center text-muted-foreground">
        No data to display
      </div>
    );
  }

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square min-h-[350px] w-full"
    >
      <RechartsPieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel formatter={(value: number) => formatCurrency(value)} />}
        />
        <Pie
          data={chartData}
          dataKey="amount"
          nameKey="category"
          innerRadius={60}
          strokeWidth={5}
        >
           {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <ChartLegend
          content={<ChartLegendContent nameKey="category" />}
          className="-mt-8 flex-wrap"
        />
      </RechartsPieChart>
       <div className="flex flex-col items-center justify-center">
          <p className="mt-2 text-lg font-bold">
            Total: {formatCurrency(totalAmount)}
          </p>
      </div>
    </ChartContainer>
  );
}
