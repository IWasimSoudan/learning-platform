'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import Hassan from '@/components/mascot/Hassan';
import { BookStack, Bunting, GamePad, OpenBook, QuizSheet, TreasureChest } from '@/components/illustrations/Scenes';
import { useLocale } from '@/contexts/locale-context';
import { useTranslations } from '@/locales/hooks/useTranslations';
import type { HomeTranslations } from '@/locales/translations/en/home';
import { useProgress } from '@/lib/progress/store';

export default function HomePage() {
  const { t } = useTranslations<HomeTranslations>('home');
  const locale = useLocale();
  const tasks = useProgress((state) => state.tasks);
  const toggleTask = useProgress((state) => state.toggleTask);
  const weeklyPercent = useProgress((state) => state.weeklyPercent);
  const questDone = useProgress((state) => state.questDone);
  const [askOpen, setAskOpen] = useState(false);

  if (!t) return null;

  const taskCopy = { read: t.taskRead, question: t.taskQuestion, stars: t.taskStars };

  return (
    <div className="flex flex-col gap-4 lg:flex-row">
      <section className="min-w-0 flex-1 space-y-4">
        <article className="elevated relative overflow-hidden rounded-[28px] border border-border bg-surface p-4 sm:p-6">
          <div className="pointer-events-none absolute start-4 top-4 hidden sm:block"><Bunting /></div>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Hassan pose="wave" className="h-40 w-32 shrink-0" />
            <div className="w-full">
              <h1 className="text-2xl font-extrabold sm:text-3xl">{t.heroTitle}</h1>
              <p className="mt-1 text-muted" dir="ltr">{t.heroSubtitle}</p>
              <div className="mt-4 rounded-2xl bg-primary-soft p-3">
                <div className="mb-2 flex items-center justify-between gap-3 text-sm font-bold">
                  <span>{t.quest}</span>
                  <span>{questDone}/2</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-surface">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${questDone * 50}%` }} />
                </div>
              </div>
            </div>
            <TreasureChest className="h-16 w-20 shrink-0" />
          </div>
        </article>
        <div dir="ltr" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <article dir={locale} className="elevated relative rounded-[28px] border-2 border-primary bg-primary-soft p-4">
            <span className="absolute end-4 top-4 rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-fg">{t.now}</span>
            <h2 className="text-xl font-extrabold">{t.mission}</h2>
            <OpenBook className="mx-auto my-3 h-28 w-40" />
            <p className="text-center text-lg font-extrabold">{t.missionBook}</p>
            <p className="text-center text-sm text-muted">{t.missionNote}</p>
            <Link href="/stories/garden" className="mt-4 flex justify-center rounded-full bg-primary px-4 py-2.5 text-lg font-bold text-primary-fg hover:bg-primary-hover">{t.startReading}</Link>
            <p className="mt-3 text-center text-sm font-bold text-muted">⏱ {t.minutes} · {t.xp}</p>
          </article>
          <ActionCard href="/stories" title={t.libraryTitle} text={t.libraryText} action={t.enterLibrary} art={<BookStack />} />
          <ActionCard href="/games" title={t.gamesTitle} text={t.gamesText} action={t.playNow} art={<GamePad />} />
          <ActionCard href="/quiz" title={t.quizTitle} text={t.quizText} action={t.startQuiz} art={<QuizSheet />} />
        </div>
      </section>
      <aside className="elevated h-fit w-full rounded-[28px] border border-border bg-surface p-4 lg:w-72">
        <h2 className="text-center text-xl font-extrabold">{t.achievements}</h2>
        <p className="mt-3 text-center text-sm font-bold text-muted">{t.weekProgress}</p>
        <ProgressRing value={weeklyPercent} />
        <div className="mb-3 flex justify-center gap-1" aria-hidden="true">
          <Star /><Star /><Star />
        </div>
        <h3 className="font-extrabold">{t.todayTasks}</h3>
        <ul className="mt-2 space-y-2">
          {tasks.map((task) => (
            <li key={task.id}>
              <label className="flex items-center gap-2 text-sm font-bold">
                <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} className="size-4 accent-success" />
                <span className={task.done ? 'text-muted line-through' : ''}>{taskCopy[task.id]}</span>
              </label>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setAskOpen(true)} className="mt-4 w-full rounded-full border border-border bg-primary-soft px-3 py-2 text-sm font-bold">
          {t.ask}
        </button>
      </aside>
      {askOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/30 p-4" onClick={() => setAskOpen(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="ask-title" className="elevated w-full max-w-md rounded-[28px] bg-surface p-5" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center gap-3">
              <Hassan pose="thinking" className="h-24 w-20" />
              <h2 id="ask-title" className="text-2xl font-extrabold">{t.askTitle}</h2>
            </div>
            <p className="mt-3 text-lg leading-8">{t.askBody}</p>
            <Link href="/stories/garden" className="mt-4 inline-flex rounded-full bg-primary px-4 py-2 font-bold text-primary-fg" onClick={() => setAskOpen(false)}>
              {t.startReading}
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ActionCard({ href, title, text, action, art }: { href: string; title: string; text: string; action: string; art: ReactNode }) {
  return (
    <article className="elevated flex flex-col rounded-[28px] border border-border bg-surface p-4 text-center">
      <div className="mx-auto">{art}</div>
      <h2 className="mt-2 text-lg font-extrabold">{title}</h2>
      <p className="mt-1 flex-1 text-sm font-bold text-muted">{text}</p>
      <Link href={href} className="mt-4 rounded-full bg-primary px-4 py-2.5 font-bold text-primary-fg hover:bg-primary-hover">{action}</Link>
    </article>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 20 20" className="size-4 fill-gold" aria-hidden="true">
      <path d="m10 1 2.4 5.7 6.1.5-4.7 3.9 1.5 6-5.3-3.3L4.7 17l1.5-6L1.5 7.2l6.1-.5z" />
    </svg>
  );
}

function ProgressRing({ value }: { value: number }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  return (
    <svg viewBox="0 0 100 100" className="mx-auto my-2 size-28" role="img" aria-label={`${value}%`}>
      <circle cx="50" cy="50" r={radius} className="fill-none stroke-primary-soft" strokeWidth="10" />
      <circle cx="50" cy="50" r={radius} className="fill-none stroke-primary" strokeWidth="10" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} transform="rotate(-90 50 50)" />
      <text x="50" y="56" textAnchor="middle" className="fill-foreground text-[18px] font-extrabold">{value}%</text>
    </svg>
  );
}
