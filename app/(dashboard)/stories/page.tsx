'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import Hassan from '@/components/mascot/Hassan';
import { useLocale } from '@/contexts/locale-context';
import { useToast } from '@/contexts/toast-context';
import type { StoriesTranslations } from '@/locales/translations/en/stories';
import { useTranslations } from '@/locales/hooks/useTranslations';
import { stories, type StoryCategory } from '@/lib/content/stories';
import { tx } from '@/lib/content/text';
import { useProgress } from '@/lib/progress/store';
import { chime } from '@/lib/sound';
import { speak } from '@/lib/speak';

const filters = ['all', 'adventures', 'nature', 'morals', 'science', 'favorites'] as const;

export default function StoriesPage() {
  const { t } = useTranslations<StoriesTranslations>('stories');
  const locale = useLocale();
  const { show } = useToast();
  const progress = useProgress((state) => state.storyProgress);
  const unlocked = useProgress((state) => state.unlocked);
  const unlockStory = useProgress((state) => state.unlockStory);
  const [filter, setFilter] = useState<(typeof filters)[number]>('all');
  const [query, setQuery] = useState('');
  const featured = stories.find((story) => story.featured) ?? stories[0];

  const visible = useMemo(() => {
    return stories.filter((story) => {
      if (story.featured) return false;
      const title = tx(story.title, locale).toLowerCase();
      if (query && !title.includes(query.trim().toLowerCase())) return false;
      if (filter === 'all') return true;
      if (filter === 'favorites') return story.favorite;
      return story.category === (filter as StoryCategory);
    });
  }, [filter, locale, query]);

  if (!t || !featured) return null;
  const labels = { all: t.all, adventures: t.adventures, nature: t.nature, morals: t.morals, science: t.science, favorites: t.favorites };

  return (
    <div className="space-y-5">
      <section className="elevated relative overflow-hidden rounded-[28px] border border-border bg-primary-soft p-5 sm:p-8">
        <div className="flex flex-col items-center gap-4 text-center lg:flex-row lg:text-start">
          <Hassan pose="point" className="h-36 w-28" />
          <div className="flex-1">
            <p className="font-bold text-primary">{t.featured}</p>
            <h1 className="mt-1 text-3xl font-extrabold">{tx(featured.title, locale)}</h1>
            <p className="mt-2 text-muted">{tx(featured.blurb, locale)}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
              <Link href={`/stories/${featured.id}`} className="rounded-full bg-success px-5 py-2.5 text-lg font-bold text-surface">{t.readNow}</Link>
              <button type="button" className="rounded-full bg-sky px-5 py-2.5 text-lg font-bold text-surface" onClick={() => speak(tx(featured.pages[0].text, locale), locale, () => undefined)}>
                {t.listen}
              </button>
            </div>
          </div>
        </div>
      </section>
      <div className="flex flex-wrap justify-center gap-2">
        {filters.map((item) => (
          <button key={item} type="button" onClick={() => setFilter(item)} className={`rounded-full px-4 py-2 text-sm font-bold ${filter === item ? 'bg-primary text-primary-fg' : 'bg-surface text-foreground'} border border-border`} aria-pressed={filter === item}>
            {labels[item]}
          </button>
        ))}
      </div>
      <div className="rounded-[28px] bg-wood-deep p-4 sm:p-6">
        {visible.length === 0 ? <p className="rounded-2xl bg-wood p-6 text-center font-bold text-foreground">{t.empty}</p> : null}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {visible.map((story) => {
            const open = unlocked.includes(story.id);
            const percent = progress[story.id] ?? 0;
            return (
              <article key={story.id} className="flex flex-col rounded-3xl bg-wood p-3 text-center">
                <div className={`flex h-36 items-end justify-center rounded-2xl ${coverClass(story.category)} p-3`}>
                  <span className="rounded-full bg-surface px-2 py-1 text-xs font-bold">{t.level} {story.level}</span>
                </div>
                <h2 className="mt-3 min-h-12 text-sm font-extrabold text-surface">{tx(story.title, locale)}</h2>
                {open ? (
                  <>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface/40">
                      <div className="h-full rounded-full bg-success" style={{ width: `${percent}%` }} />
                    </div>
                    <p className="mt-1 text-xs font-bold text-surface">{percent}% {t.progress}</p>
                    <Link href={`/stories/${story.id}`} className="mt-3 rounded-full bg-primary px-3 py-2 text-sm font-bold text-primary-fg">{t.open}</Link>
                  </>
                ) : (
                  <button
                    type="button"
                    className="mt-3 rounded-full bg-gold px-3 py-2 text-sm font-bold text-foreground"
                    onClick={() => {
                      const ok = unlockStory(story.id, story.lockedStars ?? 0);
                      chime(ok ? 'success' : 'tap');
                      show(ok ? t.opened : t.locked);
                    }}
                  >
                    {t.unlockFor} {story.lockedStars} ⭐
                  </button>
                )}
              </article>
            );
          })}
        </div>
        <div className="mx-auto mt-4 h-4 w-[92%] rounded-full bg-shelf" />
      </div>
      <div className="elevated sticky bottom-3 flex flex-col gap-3 rounded-full border border-border bg-surface px-4 py-3 sm:flex-row sm:items-center">
        <label className="flex flex-1 items-center gap-2">
          <span className="sr-only">{t.search}</span>
          <span aria-hidden="true">🔍</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} className="w-full bg-transparent font-bold outline-none placeholder:text-muted" />
        </label>
        <p className="text-sm font-bold text-primary">{t.nextMission}</p>
      </div>
    </div>
  );
}

function coverClass(category: StoryCategory) {
  if (category === 'adventures') return 'bg-sky';
  if (category === 'nature') return 'bg-success';
  if (category === 'morals') return 'bg-gold';
  return 'bg-primary';
}
