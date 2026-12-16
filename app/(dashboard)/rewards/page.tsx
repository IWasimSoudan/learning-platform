'use client';

import Hassan from '@/components/mascot/Hassan';
import { useLocale } from '@/contexts/locale-context';
import { useToast } from '@/contexts/toast-context';
import type { RewardsTranslations } from '@/locales/translations/en/rewards';
import { useTranslations } from '@/locales/hooks/useTranslations';
import { rewards } from '@/lib/content/rewards';
import { tx } from '@/lib/content/text';
import { useProgress } from '@/lib/progress/store';
import { chime } from '@/lib/sound';

const icons = { book: '📖', tree: '🌳', medal: '🏅', star: '⭐', ear: '👂' };

export default function RewardsPage() {
  const { t } = useTranslations<RewardsTranslations>('rewards');
  const locale = useLocale();
  const points = useProgress((state) => state.points);
  const owned = useProgress((state) => state.rewards);
  const claimReward = useProgress((state) => state.claimReward);
  const { show } = useToast();
  if (!t) return null;

  return (
    <div className="space-y-5">
      <header className="flex items-center gap-4">
        <Hassan pose="celebrate" className="h-28 w-24" />
        <div>
          <h1 className="text-3xl font-extrabold">{t.title}</h1>
          <p className="font-bold text-muted">{t.subtitle}</p>
          <p className="mt-1 font-extrabold text-primary">{t.points}: {points}</p>
        </div>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rewards.map((reward) => {
          const mine = owned.includes(reward.id);
          return (
            <article key={reward.id} className={`elevated rounded-[28px] border p-5 ${mine ? 'border-primary bg-primary-soft' : 'border-border bg-surface'}`}>
              <div className="text-4xl" aria-hidden="true">{icons[reward.icon]}</div>
              <h2 className="mt-2 text-xl font-extrabold">{tx(reward.title, locale)}</h2>
              <p className="mt-1 font-bold text-muted">{tx(reward.text, locale)}</p>
              <p className="mt-3 text-sm font-extrabold">{mine ? t.unlocked : `${reward.cost} ⭐`}</p>
              {mine ? null : (
                <button
                  type="button"
                  className="mt-3 rounded-full bg-primary px-4 py-2 font-bold text-primary-fg"
                  onClick={() => {
                    const ok = claimReward(reward.id, reward.cost);
                    chime(ok ? 'success' : 'tap');
                    show(ok ? t.claimed : t.need);
                  }}
                >
                  {t.claim}
                </button>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
