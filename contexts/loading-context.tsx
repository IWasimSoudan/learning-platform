'use client';

import { createContext, useContext, useMemo, useState } from 'react';

type LoadingContextValue = {
  isLoading: boolean;
  setLoading: (value: boolean) => void;
};

const LoadingContext = createContext<LoadingContextValue | null>(null);

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setLoading] = useState(false);
  const value = useMemo(() => ({ isLoading, setLoading }), [isLoading]);

  return <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>;
}

export function useLoading() {
  const value = useContext(LoadingContext);
  if (!value) throw new Error('Loading provider missing');
  return value;
}
