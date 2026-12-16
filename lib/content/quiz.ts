import type { Choice } from '@/lib/content/stories';
import type { Copy } from '@/lib/content/text';

export type QuizItem = {
  id: string;
  prompt: Copy;
  hint: Copy;
  answer: string;
  options: Choice[];
};

export const quizItems: QuizItem[] = [
  {
    id: 'place',
    prompt: { ar: 'أين وقف حسن في البستان؟', en: 'Where did Hassan stand in the garden?' },
    hint: { ar: 'ارجع إلى أول جملة في قصة البستان. المكان مذكور هناك.', en: 'Go back to the first sentence of the garden story. The place is written there.' },
    answer: 'tree',
    options: [
      { id: 'sea', label: { ar: 'في البحر', en: 'In the sea' } },
      { id: 'tree', label: { ar: 'تحت الشجرة', en: 'Under the tree' } },
      { id: 'roof', label: { ar: 'فوق السطح', en: 'On the roof' } },
    ],
  },
  {
    id: 'animal',
    prompt: { ar: 'من كان قرب البركة؟', en: 'Who was near the pond?' },
    hint: { ar: 'انظر إلى الصفحة الثانية. الحيوان الصغير يقف عند الماء.', en: 'Look at the second page. The small animal is standing by the water.' },
    answer: 'deer',
    options: [
      { id: 'lion', label: { ar: 'أسد', en: 'A lion' } },
      { id: 'deer', label: { ar: 'غزال صغير', en: 'A small deer' } },
      { id: 'boat', label: { ar: 'قارب', en: 'A boat' } },
    ],
  },
  {
    id: 'care',
    prompt: { ar: 'ماذا يفعل الأصدقاء في البستان؟', en: 'What do the friends do in the garden?' },
    hint: { ar: 'اقرأ ما قاله الغزال. هو يصف عمل الأصدقاء.', en: 'Read what the deer said. It describes what the friends do.' },
    answer: 'care',
    options: [
      { id: 'care', label: { ar: 'يحافظون عليه', en: 'They take care of it' } },
      { id: 'break', label: { ar: 'يكسرون الأغصان', en: 'They break the branches' } },
      { id: 'leave', label: { ar: 'يتركونه بلا ماء', en: 'They leave it without water' } },
    ],
  },
];
