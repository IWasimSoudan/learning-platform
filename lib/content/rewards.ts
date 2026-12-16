import type { Copy } from '@/lib/content/text';

export type Reward = {
  id: string;
  title: Copy;
  text: Copy;
  cost: number;
  icon: 'book' | 'tree' | 'medal' | 'star' | 'ear';
};

export const rewards: Reward[] = [
  {
    id: 'reader',
    title: { ar: 'قارئ الأسبوع', en: 'Reader of the Week' },
    text: { ar: 'أنهيت قصة وبقيت فضوليًا.', en: 'You finished a story and stayed curious.' },
    cost: 0,
    icon: 'book',
  },
  {
    id: 'garden',
    title: { ar: 'صديق البستان', en: 'Garden Friend' },
    text: { ar: 'ساعدت الأزهار والماء أن يبقيا معًا.', en: 'You helped the flowers and the water stay together.' },
    cost: 40,
    icon: 'tree',
  },
  {
    id: 'quiz',
    title: { ar: 'بطل الاختبار', en: 'Quiz Champion' },
    text: { ar: 'جرّبت وفكّرت قبل أن تجيب.', en: 'You tried and thought before you answered.' },
    cost: 60,
    icon: 'medal',
  },
  {
    id: 'stars',
    title: { ar: 'جامع النجوم', en: 'Star Collector' },
    text: { ar: 'جمعت نقاطًا من القراءة واللعب.', en: 'You gathered points from reading and play.' },
    cost: 80,
    icon: 'star',
  },
  {
    id: 'listener',
    title: { ar: 'مستمع ماهر', en: 'Skilled Listener' },
    text: { ar: 'أصغيت للكلمات كلمةً كلمة.', en: 'You listened to the words one by one.' },
    cost: 50,
    icon: 'ear',
  },
];
