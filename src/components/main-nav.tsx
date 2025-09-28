'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Calendar, PieChart, Settings, ListChecks, Wand2, Target } from 'lucide-react';
import { cn } from '@/lib/utils';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: Calendar },
  { href: '/transactions', label: 'Transactions', icon: ListChecks },
  { href: '/goals', label: 'Goals', icon: Target },
  { href: '/analysis', label: 'Analysis', icon: PieChart },
  { href: '/ai', label: 'AI', icon: Wand2 },
  { href: '/settings', label: 'Settings', icon: Settings },
];

interface MainNavProps extends React.HTMLAttributes<HTMLElement> {
  isMobile?: boolean;
  onLinkClick?: () => void;
}

export function MainNav({ className, isMobile, onLinkClick, ...props }: MainNavProps) {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        'items-center',
        isMobile ? 'flex flex-col space-y-2 p-2' : 'hidden space-x-2 md:flex',
        className
      )}
      {...props}
    >
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onLinkClick}
          className={cn(
            'flex items-center gap-3 rounded-md px-3 py-2 text-base font-medium transition-colors md:text-sm',
            isMobile && 'w-full justify-start',
            pathname === link.href
              ? 'bg-primary/10 text-primary'
              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
          )}
        >
          <link.icon className="h-5 w-5 md:h-4 md:w-4" />
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
