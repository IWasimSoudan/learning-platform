'use client';

import Link from 'next/link';
import { GamePad } from '@/components/illustrations/Scenes';
import { useLocale } from '@/contexts/locale-context';
import type { GamesTranslations } from '@/locales/translations/en/games';
import { useTranslations } from '@/locales/hooks/useTranslations';
import { games } from '@/lib/content/games';
import { tx } from '@/lib/content/text';

export default function GamesPage() {
  const { t } = useTranslations<GamesTranslations>('games');
  const locale = useLocale();
  if (!t) return null;

  return (
    <div className="space-y-5">
      <header className="flex items-center gap-4">
        <GamePad className="h-20 w-24" />
        <div>
          <h1 className="text-3xl font-extrabold">{t.title}</h1>
          <p className="font-bold text-muted">{t.subtitle}</p>
        </div>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {games.map((game) => (
          <article key={game.id} className="elevated flex flex-col rounded-[28px] border border-border bg-surface p-5">
            <h2 className="text-2xl font-extrabold">{tx(game.title, locale)}</h2>
            <p className="mt-2 flex-1 font-bold text-muted">{tx(game.text, locale)}</p>
            <p className="mt-3 font-bold text-primary">+{game.xp} XP</p>
            <Link href={`/games/${game.id}`} className="mt-4 rounded-full bg-primary px-4 py-2.5 text-center text-lg font-bold text-primary-fg hover:bg-primary-hover">{t.play}</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
