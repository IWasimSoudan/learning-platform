'use client';

import { createContext, useContext, useMemo, useState } from 'react';

type ToastContextValue = {
  message: string;
  show: (message: string) => void;
  clear: () => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState('');
  const value = useMemo(
    () => ({
      message,
      show: setMessage,
      clear: () => setMessage(''),
    }),
    [message],
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const value = useContext(ToastContext);
  if (!value) throw new Error('Toast provider missing');
  return value;
}
