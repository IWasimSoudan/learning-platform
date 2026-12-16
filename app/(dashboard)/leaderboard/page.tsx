'use client';

import Link from 'next/link';
import { useState } from 'react';
import Hassan from '@/components/mascot/Hassan';
import { TreasureChest } from '@/components/illustrations/Scenes';
import { useLocale } from '@/contexts/locale-context';
import type { LeaderboardTranslations } from '@/locales/translations/en/leaderboard';
import { useTranslations } from '@/locales/hooks/useTranslations';
import { boards, type BoardId, type BoardRow } from '@/lib/content/leaderboard';
import { tx } from '@/lib/content/text';
import { useProgress } from '@/lib/progress/store';

const filters: BoardId[] = ['week', 'month', 'class', 'school'];

export default function LeaderboardPage() {
  const { t } = useTranslations<LeaderboardTranslations>('leaderboard');
  const locale = useLocale();
  const weeklyScore = useProgress((state) => state.weeklyScore);
  const [filter, setFilter] = useState<BoardId>('week');
  if (!t) return null;

  const rows = boards[filter].map((row) => (row.id === 'me' && filter === 'week' ? { ...row, score: weeklyScore } : row));
  const ranked = [...rows].sort((a, b) => b.score - a.score);
  const podium = [ranked[1], ranked[0], ranked[2]].filter(Boolean);
  const rest = ranked.slice(3);

  return (
    <div className="space-y-4">
      <section className="overflow-hidden rounded-[28px] bg-gradient-to-b from-sky-soft to-primary-soft px-4 py-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-center text-3xl font-extrabold sm:text-start">{t.title}</h1>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button key={item} type="button" onClick={() => setFilter(item)} className={`rounded-full px-3 py-1.5 text-sm font-bold ${filter === item ? 'bg-primary text-primary-fg' : 'bg-surface text-foreground'}`} aria-pressed={filter === item}>
                {t[item]}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-col items-center gap-4 lg:flex-row lg:items-end">
          <div dir="ltr" className="flex flex-1 items-end justify-center gap-3">
            {podium.map((row, index) => (
              <Podium key={row.id} row={row} place={index === 0 ? 2 : index === 1 ? 1 : 3} youLabel={t.you} />
            ))}
          </div>
          <div className="flex items-end gap-2">
            <p className="max-w-56 rounded-3xl bg-surface p-3 text-sm font-bold shadow">{t.speech}</p>
            <Hassan pose="trophy" className="h-40 w-32" />
          </div>
        </div>
      </section>
      <ol className="elevated divide-y divide-border overflow-hidden rounded-[28px] border border-border bg-surface">
        {rest.map((row, index) => (
          <li key={row.id} className={`flex items-center gap-3 px-4 py-3 ${row.id === 'me' ? 'bg-primary-soft' : ''}`}>
            <span className="w-6 font-extrabold">{index + 4}</span>
            <span className={`grid size-9 place-items-center rounded-full font-extrabold text-surface ${tone(row.tone)}`}>{row.name.slice(0, 1)}</span>
            <span className="flex-1 font-extrabold">{row.name}{row.id === 'me' ? ` (${t.you})` : ''}</span>
            {row.title ? <span className="hidden text-sm font-bold text-muted sm:inline">{tx(row.title, locale)}</span> : null}
            {row.bonus ? <span className="rounded-full bg-success-soft px-2 py-1 text-xs font-bold text-success">+{row.bonus}</span> : null}
            <span className="font-extrabold text-primary">⭐ {row.score}</span>
          </li>
        ))}
      </ol>
      <section className="elevated flex flex-col items-center justify-between gap-3 rounded-[28px] border border-border bg-primary-soft p-4 sm:flex-row">
        <Hassan pose="point" className="h-20 w-16" />
        <p className="flex-1 text-center text-lg font-extrabold sm:text-start">{t.challenge}</p>
        <TreasureChest />
        <Link href="/stories/garden" className="rounded-full bg-primary px-4 py-2 font-bold text-primary-fg">{t.read}</Link>
      </section>
    </div>
  );
}

function Podium({ row, place, youLabel }: { row: BoardRow; place: 1 | 2 | 3; youLabel: string }) {
  const height = place === 1 ? 'h-36' : place === 2 ? 'h-28' : 'h-24';
  const face = place === 1 ? 'bg-gold' : place === 2 ? 'bg-silver' : 'bg-bronze';
  return (
    <div className="flex w-28 flex-col items-center">
      <span className={`grid size-14 place-items-center rounded-full text-lg font-extrabold text-foreground ${face}`}>{row.name.slice(0, 1)}</span>
      <p className="mt-1 text-center text-sm font-extrabold">{row.name}{row.id === 'me' ? ` (${youLabel})` : ''}</p>
      <p className="text-sm font-bold text-primary">{row.score}</p>
      <div className={`mt-2 flex w-full items-start justify-center rounded-t-2xl pt-2 text-2xl font-extrabold text-foreground ${height} ${place === 1 ? 'bg-gold' : place === 2 ? 'bg-silver' : 'bg-bronze'}`}>{place}</div>
    </div>
  );
}

function tone(name: BoardRow['tone']) {
  if (name === 'primary') return 'bg-primary';
  if (name === 'sky') return 'bg-sky';
  if (name === 'success') return 'bg-success';
  if (name === 'gold') return 'bg-gold-deep';
  return 'bg-wood-deep';
}
