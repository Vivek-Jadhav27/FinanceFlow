'use client';

import { Logo } from '@/components/logo';
import { MainNav } from '@/components/main-nav';
import { UserNav } from '@/components/user-nav';
import { AddTransactionDialog } from '@/components/transactions/add-transaction-dialog';
import { Button } from '@/components/ui/button';
import { Menu, PlusCircle } from 'lucide-react';
import { ProtectedRoute } from '@/components/protected-route';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useState } from 'react';
import { Toaster } from 'sonner';

function MainApp({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <SheetHeader className="p-4">
                  <SheetTitle>
                    <Logo />
                  </SheetTitle>
                  <SheetDescription>
                    Navigate through your financial dashboard.
                  </SheetDescription>
                </SheetHeader>
                <MainNav isMobile onLinkClick={() => setMobileMenuOpen(false)} />
              </SheetContent>
            </Sheet>
            <Logo className="hidden md:flex" />
            <div className="hidden md:block">
              <MainNav />
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <AddTransactionDialog>
              <Button>
                <PlusCircle className="h-4 w-4 md:mr-2" />
                <span className="hidden md:inline">New Transaction</span>
              </Button>
            </AddTransactionDialog>
            <UserNav />
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="container mx-auto p-4 sm:px-6">{children}</div>
      </main>

      {/* ✅ Mount Toaster here so toast.info() works */}
      <Toaster richColors closeButton position="bottom-right" />
    </div>
  );
}

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <MainApp>{children}</MainApp>
    </ProtectedRoute>
  );
}
