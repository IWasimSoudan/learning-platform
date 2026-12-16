'use client';

import Link from 'next/link';
import { useState } from 'react';
import Hassan from '@/components/mascot/Hassan';
import { useLocale } from '@/contexts/locale-context';
import { useToast } from '@/contexts/toast-context';
import type { QuizTranslations } from '@/locales/translations/en/quiz';
import { useTranslations } from '@/locales/hooks/useTranslations';
import { quizItems } from '@/lib/content/quiz';
import { tx } from '@/lib/content/text';
import { useProgress } from '@/lib/progress/store';
import { chime } from '@/lib/sound';

export default function QuizPage() {
  const { t } = useTranslations<QuizTranslations>('quiz');
  const locale = useLocale();
  const { show } = useToast();
  const award = useProgress((state) => state.award);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState('');
  const [hint, setHint] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);
  if (!t) return null;

  const item = quizItems[index];

  function choose(id: string) {
    if (picked === item.answer) return;
    setPicked(id);
    if (id === item.answer) {
      chime('success');
      show(t?.correct ?? '');
      setCorrectCount((count) => count + 1);
      return;
    }
    chime('tap');
    setHint(true);
    show(t?.retry ?? '');
  }

  function next() {
    if (index === quizItems.length - 1) {
      setDone(true);
      award('quiz:garden', 30);
      return;
    }
    setIndex(index + 1);
    setPicked('');
    setHint(false);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="flex items-center gap-3">
        <Hassan pose={done ? 'celebrate' : hint ? 'thinking' : 'listen'} className="h-28 w-24" />
        <div>
          <h1 className="text-3xl font-extrabold">{t.title}</h1>
          <p className="font-bold text-muted">{t.subtitle}</p>
        </div>
      </header>
      {done ? (
        <section className="elevated rounded-[28px] bg-surface p-6 text-center">
          <p className="text-2xl font-extrabold">{t.result}</p>
          <p className="mt-2 text-lg font-bold text-primary">{t.score}: {correctCount}/{quizItems.length}</p>
          <div className="mt-4 flex justify-center gap-2">
            <button type="button" className="rounded-full border border-border px-4 py-2 font-bold" onClick={() => { setDone(false); setIndex(0); setPicked(''); setHint(false); setCorrectCount(0); }}>{t.again}</button>
            <Link href="/stories/garden" className="rounded-full bg-primary px-4 py-2 font-bold text-primary-fg">{t.toStory}</Link>
          </div>
        </section>
      ) : (
        <section className="elevated rounded-[28px] border border-border bg-surface p-5">
          <p className="text-sm font-bold text-muted">{index + 1}/{quizItems.length}</p>
          <h2 className="mt-2 text-2xl font-extrabold">{tx(item.prompt, locale)}</h2>
          <div className="mt-4 grid gap-2">
            {item.options.map((option) => {
              const right = picked && option.id === item.answer && picked === option.id;
              const wrong = picked === option.id && option.id !== item.answer;
              return (
                <button key={option.id} type="button" onClick={() => choose(option.id)} className={`rounded-2xl px-4 py-3 text-start text-lg font-bold ${right ? 'bg-success-soft' : wrong ? 'bg-danger-soft' : 'bg-primary-soft'}`}>
                  {tx(option.label, locale)}
                </button>
              );
            })}
          </div>
          <button type="button" className="mt-3 font-bold text-sky-deep" onClick={() => setHint(true)}>{t.hint}</button>
          {hint ? <p className="mt-2 rounded-2xl bg-sky-soft p-3 font-bold">{tx(item.hint, locale)}</p> : null}
          {picked === item.answer ? (
            <button type="button" className="mt-4 rounded-full bg-primary px-4 py-2 font-bold text-primary-fg" onClick={next}>{t.next}</button>
          ) : null}
        </section>
      )}
    </div>
  );
}
