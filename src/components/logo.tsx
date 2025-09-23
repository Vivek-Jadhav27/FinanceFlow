import { TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'flex items-center justify-center gap-2 text-lg font-bold text-primary',
        className
      )}
    >
      <div className="rounded-full bg-primary/20 p-2">
        <TrendingUp className="h-5 w-5" />
      </div>
      <span className="text-xl font-headline font-extrabold tracking-tight text-foreground">
        FinanceFlow
      </span>
    </div>
  );
}
