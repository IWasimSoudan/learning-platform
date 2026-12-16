import { gamesTranslations as arGames } from './ar/games';
import { homeTranslations as arHome } from './ar/home';
import { leaderboardTranslations as arLeaderboard } from './ar/leaderboard';
import { quizTranslations as arQuiz } from './ar/quiz';
import { readerTranslations as arReader } from './ar/reader';
import { rewardsTranslations as arRewards } from './ar/rewards';
import { shellTranslations as arShell } from './ar/shell';
import { storiesTranslations as arStories } from './ar/stories';
import { gamesTranslations as enGames } from './en/games';
import { homeTranslations as enHome } from './en/home';
import { leaderboardTranslations as enLeaderboard } from './en/leaderboard';
import { quizTranslations as enQuiz } from './en/quiz';
import { readerTranslations as enReader } from './en/reader';
import { rewardsTranslations as enRewards } from './en/rewards';
import { shellTranslations as enShell } from './en/shell';
import { storiesTranslations as enStories } from './en/stories';
import type { Locale } from '@/lib/locale';

const dictionaries = {
  en: {
    shell: enShell,
    home: enHome,
    stories: enStories,
    reader: enReader,
    games: enGames,
    leaderboard: enLeaderboard,
    rewards: enRewards,
    quiz: enQuiz,
  },
  ar: {
    shell: arShell,
    home: arHome,
    stories: arStories,
    reader: arReader,
    games: arGames,
    leaderboard: arLeaderboard,
    rewards: arRewards,
    quiz: arQuiz,
  },
} as const;

export type PageKey = keyof (typeof dictionaries)['ar'];

export function getTranslations(locale: Locale, page: PageKey) {
  return dictionaries[locale][page];
}
