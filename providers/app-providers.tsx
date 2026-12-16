'use client';

import { useEffect } from 'react';
import { LoadingProvider } from '@/contexts/loading-context';
import { LocaleProvider } from '@/contexts/locale-context';
import { ToastProvider } from '@/contexts/toast-context';
import type { Locale } from '@/lib/locale';
import { useProgress } from '@/lib/progress/store';

export default function AppProviders({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  useEffect(() => {
    void useProgress.persist.rehydrate();
  }, []);

  return (
    <LocaleProvider locale={locale}>
      <LoadingProvider>
        <ToastProvider>{children}</ToastProvider>
      </LoadingProvider>
    </LocaleProvider>
  );
}
