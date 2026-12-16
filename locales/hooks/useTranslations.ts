'use client';

import { useLocale } from '@/contexts/locale-context';
import { getTranslations, type PageKey } from '@/locales/translations/loader';

export function useTranslations<T>(page: PageKey): { t: T | undefined } {
  const locale = useLocale();
  return { t: getTranslations(locale, page) as T };
}
