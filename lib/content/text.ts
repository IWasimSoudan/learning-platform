import type { Locale } from '@/lib/locale';

export type Copy = { ar: string; en: string };

export function tx(copy: Copy, locale: Locale) {
  return copy[locale];
}
