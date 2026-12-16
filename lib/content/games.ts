import type { Copy } from '@/lib/content/text';

export type GameId = 'match' | 'order' | 'letter';

export type GameInfo = { id: GameId; title: Copy; text: Copy; xp: number };

export const games: GameInfo[] = [
  {
    id: 'match',
    title: { ar: 'طابق الكلمة', en: 'Match the Word' },
    text: { ar: 'صل كل كلمة بصورتها.', en: 'Connect each word with its picture.' },
    xp: 20,
  },
  {
    id: 'order',
    title: { ar: 'رتّب الجملة', en: 'Order the Sentence' },
    text: { ar: 'أعد الكلمات إلى مكانها.', en: 'Put the words back in order.' },
    xp: 20,
  },
  {
    id: 'letter',
    title: { ar: 'الحرف الناقص', en: 'Missing Letter' },
    text: { ar: 'أكمل كلمة الغزال.', en: 'Finish the word for deer.' },
    xp: 15,
  },
];

export const matchPairs = [
  { id: 'deer', word: { ar: 'غزال', en: 'deer' }, emoji: '🦌' },
  { id: 'tree', word: { ar: 'شجرة', en: 'tree' }, emoji: '🌳' },
  { id: 'book', word: { ar: 'كتاب', en: 'book' }, emoji: '📖' },
  { id: 'star', word: { ar: 'نجمة', en: 'star' }, emoji: '⭐' },
];

export const orderWords = [
  { id: 'stood', label: { ar: 'وقف', en: 'stood' } },
  { id: 'hassan', label: { ar: 'حسن', en: 'Hassan' } },
  { id: 'under', label: { ar: 'تحت', en: 'under' } },
  { id: 'tree', label: { ar: 'الشجرة', en: 'the tree' } },
];

export const orderAnswer = ['stood', 'hassan', 'under', 'tree'];

export const letterChoices = [
  { id: 'lam', label: 'ل' },
  { id: 'nun', label: 'ن' },
  { id: 'mim', label: 'م' },
];
