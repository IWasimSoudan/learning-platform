'use client';

import { useEffect } from 'react';
import { useLoading } from '@/contexts/loading-context';
import { useToast } from '@/contexts/toast-context';
import AppHeader from './AppHeader';

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const { isLoading } = useLoading();
  const { message, clear } = useToast();

  useEffect(() => {
    if (!message) return undefined;
    const timer = window.setTimeout(clear, 2800);
    return () => window.clearTimeout(timer);
  }, [message, clear]);

  return (
    <div className="min-h-screen">
      {isLoading ? <div className="fixed inset-x-0 top-0 z-50 h-1 bg-primary" /> : null}
      <AppHeader />
      <div className="mx-auto w-full max-w-7xl px-4 py-5">{children}</div>
      {message ? (
        <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
          <p className="elevated rounded-full bg-foreground px-5 py-3 text-base font-bold text-surface">{message}</p>
        </div>
      ) : null}
    </div>
  );
}
