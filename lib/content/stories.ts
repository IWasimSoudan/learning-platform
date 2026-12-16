import type { Copy } from '@/lib/content/text';

export type StoryCategory = 'adventures' | 'nature' | 'morals' | 'science';

export type Choice = { id: string; label: Copy };

export type Story = {
  id: string;
  title: Copy;
  blurb: Copy;
  category: StoryCategory;
  level: number;
  minutes: number;
  xp: number;
  favorite?: boolean;
  lockedStars?: number;
  featured?: boolean;
  mission: Copy;
  pages: { text: Copy; scene: 'garden' | 'deer' | 'tree' | 'friends' | 'moon' | 'river' }[];
  blank: { before: Copy; after: Copy; answer: string; options: Choice[] };
  question: { prompt: Copy; hint: Copy; answer: string; options: Choice[] };
};

export const stories: Story[] = [
  {
    id: 'garden',
    title: { ar: 'مغامرات شاطر حسن في البستان', en: 'Hassan’s Adventures in the Garden' },
    blurb: { ar: 'قصة جديدة في انتظارك. اقرأها واحصل على 50 نجمة.', en: 'A new story is waiting. Read it and earn 50 stars.' },
    category: 'adventures',
    level: 1,
    minutes: 15,
    xp: 50,
    featured: true,
    mission: { ar: 'مهمة نشطة: قصة الغزال', en: 'Active mission: The Deer Story' },
    pages: [
      {
        scene: 'garden',
        text: {
          ar: 'وقفَ شاطرُ حسنٍ تحتَ الشجرةِ الخضراءِ، وبيدِهِ قلمٌ أصفرُ، يبتسمُ للبستانِ.',
          en: 'Shater Hassan stood under the green tree, holding a yellow pencil and smiling at the garden.',
        },
      },
      {
        scene: 'deer',
        text: {
          ar: 'رأى غزالًا صغيرًا قربَ البركةِ. قالَ الغزالُ: الماءُ هنا صافٍ، والأصدقاءُ يحافظونَ على البستانِ.',
          en: 'He saw a small deer near the pond. The deer said, “The water here is clear, and friends take care of the garden.”',
        },
      },
    ],
    blank: {
      before: { ar: 'حسن رأى', en: 'Hassan saw a small' },
      after: { ar: 'صغيرًا.', en: '.' },
      answer: 'deer',
      options: [
        { id: 'pen', label: { ar: 'قلمًا', en: 'pencil' } },
        { id: 'deer', label: { ar: 'غزالًا', en: 'deer' } },
        { id: 'book', label: { ar: 'كتابًا', en: 'book' } },
      ],
    },
    question: {
      prompt: { ar: 'أين وقف حسن؟', en: 'Where did Hassan stand?' },
      hint: { ar: 'انظر إلى أول جملة في الصفحة. الكلمة التي تدلّ على المكان موجودة هناك.', en: 'Look at the first sentence on the page. The place word is hiding there.' },
      answer: 'tree',
      options: [
        { id: 'sea', label: { ar: 'في البحر', en: 'In the sea' } },
        { id: 'tree', label: { ar: 'تحت الشجرة', en: 'Under the tree' } },
        { id: 'roof', label: { ar: 'فوق السطح', en: 'On the roof' } },
      ],
    },
  },
  {
    id: 'deer',
    title: { ar: 'شاطر حسن والغزال الصغير', en: 'Hassan and the Little Deer' },
    blurb: { ar: 'صداقة هادئة قرب البركة.', en: 'A quiet friendship by the pond.' },
    category: 'adventures',
    level: 1,
    minutes: 12,
    xp: 40,
    mission: { ar: 'أكمل القراءة', en: 'Keep reading' },
    pages: [
      {
        scene: 'deer',
        text: {
          ar: 'مشى الغزالُ الصغيرُ بجانبِ حسنٍ، وعلّمَهُ أن يتركَ الأزهارَ تنمو في مكانِها.',
          en: 'The little deer walked beside Hassan and taught him to let the flowers grow where they are.',
        },
      },
    ],
    blank: {
      before: { ar: 'الغزال علّم حسن أن يترك', en: 'The deer taught Hassan to leave the' },
      after: { ar: 'تنمو.', en: 'growing.' },
      answer: 'flowers',
      options: [
        { id: 'flowers', label: { ar: 'الأزهار', en: 'flowers' } },
        { id: 'cars', label: { ar: 'السيارات', en: 'cars' } },
        { id: 'shoes', label: { ar: 'الأحذية', en: 'shoes' } },
      ],
    },
    question: {
      prompt: { ar: 'ماذا تعلّم حسن من الغزال؟', en: 'What did Hassan learn from the deer?' },
      hint: { ar: 'أعد قراءة الجملة. ماذا يجب أن نتركه ينمو؟', en: 'Read the sentence again. What should we let grow?' },
      answer: 'flowers',
      options: [
        { id: 'run', label: { ar: 'أن يركض سريعًا', en: 'To run fast' } },
        { id: 'flowers', label: { ar: 'أن يترك الأزهار تنمو', en: 'To let the flowers grow' } },
        { id: 'hide', label: { ar: 'أن يختبئ', en: 'To hide' } },
      ],
    },
  },
  {
    id: 'bird',
    title: { ar: 'الطائر العجيب وشجرة الأماني', en: 'The Wonderful Bird and the Wishing Tree' },
    blurb: { ar: 'طائر يهمس بأمنية لطيفة.', en: 'A bird that whispers a kind wish.' },
    category: 'science',
    level: 2,
    minutes: 14,
    xp: 45,
    mission: { ar: 'قصة جديدة', en: 'New story' },
    pages: [
      {
        scene: 'tree',
        text: {
          ar: 'حطَّ طائرٌ برتقاليٌّ على الغصنِ وقالَ: الأمنيةُ الجميلةُ هي أن نزرعَ شجرةً جديدةً.',
          en: 'An orange bird landed on the branch and said, “A beautiful wish is to plant a new tree.”',
        },
      },
    ],
    blank: {
      before: { ar: 'الأمنية الجميلة أن نزرع', en: 'The beautiful wish is to plant a' },
      after: { ar: 'جديدة.', en: '.' },
      answer: 'tree',
      options: [
        { id: 'tree', label: { ar: 'شجرة', en: 'tree' } },
        { id: 'car', label: { ar: 'سيارة', en: 'car' } },
        { id: 'cup', label: { ar: 'كوب', en: 'cup' } },
      ],
    },
    question: {
      prompt: { ar: 'ماذا تمنّى الطائر؟', en: 'What did the bird wish for?' },
      hint: { ar: 'استمع إلى كلام الطائر في الصفحة. هو يذكر شيئًا نزرعه.', en: 'Listen to the bird on the page. It names something we plant.' },
      answer: 'tree',
      options: [
        { id: 'tree', label: { ar: 'زراعة شجرة', en: 'Planting a tree' } },
        { id: 'fly', label: { ar: 'شراء طائرة', en: 'Buying a plane' } },
        { id: 'sleep', label: { ar: 'النوم طويلًا', en: 'Sleeping all day' } },
      ],
    },
  },
  {
    id: 'friends',
    title: { ar: 'أصدقاء البيئة', en: 'Friends of the Earth' },
    blurb: { ar: 'ثلاثة أصدقاء يزرعون الحياة.', en: 'Three friends planting life.' },
    category: 'nature',
    level: 1,
    minutes: 10,
    xp: 30,
    favorite: true,
    mission: { ar: 'مكتملة', en: 'Finished' },
    pages: [
      {
        scene: 'friends',
        text: {
          ar: 'اجتمعَ الأصدقاءُ حولَ النبتةِ الصغيرةِ، وسكبوا الماءَ بهدوءٍ حتى ابتسمتِ الأوراقُ.',
          en: 'The friends gathered around the little plant and poured water gently until the leaves smiled.',
        },
      },
    ],
    blank: {
      before: { ar: 'سكب الأصدقاء', en: 'The friends poured' },
      after: { ar: 'بهدوء.', en: 'gently.' },
      answer: 'water',
      options: [
        { id: 'water', label: { ar: 'الماء', en: 'water' } },
        { id: 'sand', label: { ar: 'الرمل', en: 'sand' } },
        { id: 'ink', label: { ar: 'الحبر', en: 'ink' } },
      ],
    },
    question: {
      prompt: { ar: 'لماذا ابتسمت الأوراق؟', en: 'Why did the leaves smile?' },
      hint: { ar: 'انظر ماذا سكب الأصدقاء حول النبتة.', en: 'Look at what the friends poured around the plant.' },
      answer: 'water',
      options: [
        { id: 'shout', label: { ar: 'لأنهم صرخوا', en: 'Because they shouted' } },
        { id: 'water', label: { ar: 'لأنهم سقوها الماء', en: 'Because they watered it' } },
        { id: 'left', label: { ar: 'لأنهم تركوها', en: 'Because they left it' } },
      ],
    },
  },
  {
    id: 'moon',
    title: { ar: 'حكمة القمر', en: 'The Moon’s Wisdom' },
    blurb: { ar: 'قصة هادئة تحت ضوء القمر.', en: 'A calm story under the moonlight.' },
    category: 'morals',
    level: 2,
    minutes: 11,
    xp: 35,
    lockedStars: 30,
    mission: { ar: 'مقفلة', en: 'Locked' },
    pages: [
      {
        scene: 'moon',
        text: {
          ar: 'قالَ القمرُ لحسنٍ: الكلمةُ الطيبةُ تضيءُ الليلَ مثلَ نجمةٍ صغيرةٍ.',
          en: 'The moon told Hassan, “A kind word lights the night like a little star.”',
        },
      },
    ],
    blank: {
      before: { ar: 'الكلمة الطيبة تضيء الليل مثل', en: 'A kind word lights the night like a' },
      after: { ar: 'صغيرة.', en: '.' },
      answer: 'star',
      options: [
        { id: 'star', label: { ar: 'نجمة', en: 'star' } },
        { id: 'stone', label: { ar: 'حجر', en: 'stone' } },
        { id: 'door', label: { ar: 'باب', en: 'door' } },
      ],
    },
    question: {
      prompt: { ar: 'ما الذي يضيء الليل في القصة؟', en: 'What lights the night in the story?' },
      hint: { ar: 'اقرأ تشبيه القمر. بماذا شبّه الكلمة الطيبة؟', en: 'Read the moon’s comparison. What is a kind word like?' },
      answer: 'star',
      options: [
        { id: 'star', label: { ar: 'كلمة طيبة كالنجمة', en: 'A kind word like a star' } },
        { id: 'drum', label: { ar: 'صوت الطبل', en: 'A drum' } },
        { id: 'car', label: { ar: 'ضوء السيارة', en: 'A car light' } },
      ],
    },
  },
  {
    id: 'river',
    title: { ar: 'النهر الصغير', en: 'The Little River' },
    blurb: { ar: 'رحلة قصيرة مع ماءٍ يلمع.', en: 'A short journey with shining water.' },
    category: 'nature',
    level: 1,
    minutes: 9,
    xp: 30,
    favorite: true,
    mission: { ar: 'حكاية الطبيعة', en: 'A nature tale' },
    pages: [
      {
        scene: 'river',
        text: {
          ar: 'جرى النهرُ الصغيرُ بينَ الحجارِ الملساءِ، وتبعَهُ حسنٌ وهو يعدُّ السمكَ الفضيَّ.',
          en: 'The little river ran between smooth stones, and Hassan followed it while counting the silver fish.',
        },
      },
    ],
    blank: {
      before: { ar: 'عدّ حسن السمك', en: 'Hassan counted the' },
      after: { ar: '.', en: 'fish.' },
      answer: 'silver',
      options: [
        { id: 'silver', label: { ar: 'الفضي', en: 'silver' } },
        { id: 'square', label: { ar: 'المربع', en: 'square' } },
        { id: 'loud', label: { ar: 'الصاخب', en: 'loud' } },
      ],
    },
    question: {
      prompt: { ar: 'أين جرى النهر؟', en: 'Where did the river run?' },
      hint: { ar: 'الجملة الأولى تذكر ما يحيط بالماء.', en: 'The first sentence names what surrounds the water.' },
      answer: 'stones',
      options: [
        { id: 'stones', label: { ar: 'بين الحجار الملساء', en: 'Between smooth stones' } },
        { id: 'market', label: { ar: 'داخل السوق', en: 'Inside the market' } },
        { id: 'school', label: { ar: 'فوق المدرسة', en: 'Over the school' } },
      ],
    },
  },
];

export function getStory(id: string) {
  return stories.find((story) => story.id === id);
}
