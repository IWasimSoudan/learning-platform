'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useLoading } from '@/contexts/loading-context';
import { useLocale } from '@/contexts/locale-context';
import { useToast } from '@/contexts/toast-context';
import type { ShellTranslations } from '@/locales/translations/en/shell';
import { useTranslations } from '@/locales/hooks/useTranslations';
import { setLocale } from '@/lib/set-locale';
import type { Locale } from '@/lib/locale';
import { useProgress } from '@/lib/progress/store';
import { chime } from '@/lib/sound';

const links = [
  { href: '/', key: 'home' },
  { href: '/stories', key: 'stories' },
  { href: '/games', key: 'games' },
  { href: '/leaderboard', key: 'leaderboard' },
  { href: '/rewards', key: 'rewards' },
] as const;

export default function AppHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const { t } = useTranslations<ShellTranslations>('shell');
  const points = useProgress((state) => state.points);
  const soundOn = useProgress((state) => state.soundOn);
  const toggleSound = useProgress((state) => state.toggleSound);
  const reset = useProgress((state) => state.reset);
  const { setLoading } = useLoading();
  const { show } = useToast();
  const [pending, start] = useTransition();
  const [settingsOpen, setSettingsOpen] = useState(false);

  if (!t) return null;

  function choose(next: Locale) {
    if (next === locale) return;
    chime('tap');
    start(async () => {
      setLoading(true);
      await setLocale(next);
      router.refresh();
      setLoading(false);
    });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-chrome/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Logo />
          <span className="text-lg font-extrabold leading-tight text-primary">{t.appName}</span>
        </Link>
        <nav className="order-3 flex w-full flex-wrap items-center justify-center gap-1 md:order-none md:w-auto md:flex-1">
          {links.map((link) => {
            const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            const label = t[link.key];
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`flex min-w-16 flex-col items-center gap-0.5 rounded-2xl px-2 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-primary sm:text-sm ${active ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-primary-soft'}`}
              >
                <NavIcon name={link.key} />
                <span>{label}</span>
                <span className={`h-1 w-6 rounded-full ${active ? 'bg-primary' : 'bg-transparent'}`} />
              </Link>
            );
          })}
        </nav>
        <div className="ms-auto flex items-center gap-2">
          <div dir="ltr" className="flex items-center rounded-full border border-border bg-surface p-1 text-sm font-bold">
            <button type="button" disabled={pending} onClick={() => choose('en')} className={`rounded-full px-2 py-1 ${locale === 'en' ? 'bg-primary text-primary-fg' : 'text-muted'}`} aria-pressed={locale === 'en'}>
              {t.english}
            </button>
            <button type="button" disabled={pending} onClick={() => choose('ar')} className={`rounded-full px-2 py-1 ${locale === 'ar' ? 'bg-primary-soft text-foreground' : 'text-muted'}`} aria-pressed={locale === 'ar'}>
              {t.arabic}
            </button>
          </div>
          <Link href="/rewards" className="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-primary">
            <span className="text-2xl" aria-hidden="true">🧒</span>
            <span>
              <span className="block text-sm font-extrabold">{t.hello}</span>
              <span className="block text-xs font-bold text-primary">⭐ {points} {t.points}</span>
            </span>
          </Link>
          <button type="button" onClick={() => { toggleSound(); chime('tap'); }} className="grid size-10 place-items-center rounded-full border border-border bg-surface text-lg focus-visible:outline-2 focus-visible:outline-primary" aria-label={soundOn ? t.soundOn : t.soundOff} aria-pressed={soundOn}>
            {soundOn ? '🔊' : '🔇'}
          </button>
          <button type="button" onClick={() => setSettingsOpen(true)} className="grid size-10 place-items-center rounded-full border border-border bg-surface text-lg focus-visible:outline-2 focus-visible:outline-primary" aria-label={t.settings}>
            ⚙️
          </button>
        </div>
      </div>
      {settingsOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/30 p-4" onClick={() => setSettingsOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label={t.settings} className="elevated w-full max-w-sm rounded-3xl bg-surface p-5" onClick={(event) => event.stopPropagation()}>
            <h2 className="text-2xl font-extrabold">{t.settings}</h2>
            <p className="mt-2 text-muted">{t.language}</p>
            <div className="mt-4 flex gap-2">
              <button type="button" className="rounded-full bg-primary px-4 py-2 font-bold text-primary-fg" onClick={() => { reset(); show(t.resetDone); setSettingsOpen(false); }}>
                {t.reset}
              </button>
              <button type="button" className="rounded-full border border-border px-4 py-2 font-bold" onClick={() => setSettingsOpen(false)}>
                {t.close}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 64 64" className="size-12" aria-hidden="true">
      <path d="M32 14c-8 4-16 4-26 1v28c10 4 18 3 26-1 8 4 16 5 26 1V15c-10 3-18 3-26-1z" className="fill-primary" />
      <path d="M32 16v26" className="stroke-surface" strokeWidth="2" />
      <path d="M32 8l3 6 6 .5-5 4 1.5 6L32 21l-5.5 3.5L28 18.5l-5-4 6-.5z" className="fill-gold" />
    </svg>
  );
}

function NavIcon({ name }: { name: (typeof links)[number]['key'] }) {
  const common = 'size-6';
  if (name === 'home') {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
        <path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" className="fill-current" />
      </svg>
    );
  }
  if (name === 'stories') {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
        <path d="M12 5c-3 1.2-6 1.2-9 .4v13c3 1 6 .8 9-.2 3 1 6 1.2 9 .2V5.4c-3 .8-6 .8-9-.4z" className="fill-current" />
      </svg>
    );
  }
  if (name === 'games') {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
        <rect x="2" y="8" width="20" height="9" rx="4" className="fill-current" />
        <circle cx="8" cy="12.5" r="1.2" className="fill-surface" />
        <circle cx="16" cy="11.5" r="1" className="fill-primary" />
      </svg>
    );
  }
  if (name === 'leaderboard') {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
        <path d="M7 20h10v-2H7zm1-3h8l-1-8H9zm3-9 1-4 1 4" className="fill-current" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
      <circle cx="12" cy="9" r="4" className="fill-current" />
      <path d="m12 14 2 6-2-1-2 1z" className="fill-current" />
    </svg>
  );
}
