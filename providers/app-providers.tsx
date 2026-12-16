'use client';

import { useEffect } from 'react';
import { LoadingProvider } from '@/contexts/loading-context';
import { LocaleProvider } from '@/contexts/locale-context';
import { ToastProvider } from '@/contexts/toast-context';
import { useProgress } from '@/lib/progress/store';

export default function AppProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void useProgress.persist.rehydrate();
  }, []);

  return (
    <LocaleProvider>
      <LoadingProvider>
        <ToastProvider>{children}</ToastProvider>
      </LoadingProvider>
    </LocaleProvider>
  );
}
