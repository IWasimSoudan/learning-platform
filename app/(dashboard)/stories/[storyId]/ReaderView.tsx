'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Hassan from '@/components/mascot/Hassan';
import { GardenScene, StoryScene } from '@/components/illustrations/Scenes';
import { useLocale } from '@/contexts/locale-context';
import { useToast } from '@/contexts/toast-context';
import type { ReaderTranslations } from '@/locales/translations/en/reader';
import { useTranslations } from '@/locales/hooks/useTranslations';
import { getStory } from '@/lib/content/stories';
import { tx } from '@/lib/content/text';
import { useProgress } from '@/lib/progress/store';
import { chime } from '@/lib/sound';
import { speak } from '@/lib/speak';

export default function ReaderPage() {
  const params = useParams<{ storyId: string }>();
  const story = getStory(params.storyId);
  const { t } = useTranslations<ReaderTranslations>('reader');
  const locale = useLocale();
  const { show } = useToast();
  const unlocked = useProgress((state) => state.unlocked);
  const award = useProgress((state) => state.award);
  const setStoryProgress = useProgress((state) => state.setStoryProgress);
  const [page, setPage] = useState(0);
  const [word, setWord] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [colored, setColored] = useState(false);
  const [blank, setBlank] = useState('');
  const [answer, setAnswer] = useState('');
  const [hint, setHint] = useState(false);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  if (!t) return null;
  if (!story) return <p className="rounded-3xl bg-surface p-6 font-bold">{t.missing}</p>;
  if (!unlocked.includes(story.id)) {
    return (
      <div className="rounded-3xl bg-surface p-6">
        <p className="font-bold">{t.locked}</p>
        <Link href="/stories" className="mt-4 inline-flex rounded-full bg-primary px-4 py-2 font-bold text-primary-fg">{t.back}</Link>
      </div>
    );
  }

  const current = story.pages[page];
  const words = tx(current.text, locale).split(/\s+/);
  const steps = [colored, blank === story.blank.answer, answer === story.question.answer].filter(Boolean).length;
  const percent = Math.round(((page + steps / 3) / story.pages.length) * 100);

  function turn(next: number) {
    chime('flip');
    setPage(next);
    setWord(-1);
    setPlaying(false);
    window.speechSynthesis?.cancel();
  }

  function chooseBlank(id: string) {
    setBlank(id);
    if (id === story?.blank.answer) {
      chime('success');
      show(t?.correct ?? '');
    } else {
      chime('tap');
      show(t?.retry ?? '');
    }
  }

  function chooseAnswer(id: string) {
    setAnswer(id);
    if (id === story?.question.answer) {
      chime('success');
      show(t?.correct ?? '');
      const done = Math.round((((page + 1) / (story?.pages.length ?? 1))) * 100);
      setStoryProgress(story?.id ?? '', Math.max(done, 100));
      if (award(`story:${story?.id}`, story?.xp ?? 0)) show(t?.finish ?? '');
    } else {
      chime('tap');
      setHint(true);
      show(t?.retry ?? '');
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Link href="/stories" className="font-bold text-primary">{t.back}</Link>
        <p className="font-extrabold">{tx(story.title, locale)}</p>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <article className="elevated rounded-[28px] border border-border bg-surface p-4">
          <AnimatePresence mode="wait">
            <motion.div key={page} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
              {current.scene === 'garden' ? (
                <GardenScene colored={colored} label={t.colorTree} onColor={() => { setColored(true); chime('success'); }} />
              ) : (
                <StoryScene scene={current.scene} />
              )}
              <p className="font-story mt-4 text-2xl leading-[1.9]">
                {words.map((part, index) => (
                  <span key={`${part}-${index}`} className={word === index ? 'rounded-md bg-gold px-1' : undefined}>{part} </span>
                ))}
              </p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <button type="button" disabled={page === 0} onClick={() => turn(page - 1)} className="rounded-full border border-border px-4 py-2 font-bold disabled:opacity-40">{t.previous}</button>
            <button
              type="button"
              className="rounded-full bg-sky px-4 py-2 font-bold text-surface"
              onClick={() => {
                if (playing) {
                  window.speechSynthesis?.cancel();
                  setPlaying(false);
                  setWord(-1);
                  return;
                }
                setPlaying(true);
                speak(tx(current.text, locale), locale, (index) => {
                  setWord(index);
                  if (index < 0) setPlaying(false);
                });
              }}
            >
              {playing ? t.stop : t.listen}
            </button>
            <button type="button" disabled={page === story.pages.length - 1} onClick={() => turn(page + 1)} className="rounded-full bg-primary px-4 py-2 font-bold text-primary-fg disabled:opacity-40">{t.next}</button>
          </div>
          <p className="mt-2 text-center text-sm font-bold text-muted">{t.page} {page + 1} {t.of} {story.pages.length}</p>
        </article>
        <aside className="elevated space-y-4 rounded-[28px] border border-border bg-surface p-4">
          <div className="flex items-center gap-3">
            <Hassan pose={answer === story.question.answer ? 'celebrate' : hint ? 'thinking' : 'listen'} className="h-24 w-20" />
            <h2 className="text-xl font-extrabold">{t.activities}</h2>
          </div>
          {current.scene === 'garden' ? (
            <section>
              <h3 className="font-extrabold">{t.colorTree}</h3>
              <p className="text-sm text-muted">{t.colorHint}</p>
              <p className="mt-1 font-bold text-success">{colored ? t.correct : ''}</p>
            </section>
          ) : null}
          <section>
            <h3 className="font-extrabold">{t.blankTitle}</h3>
            <p className="font-story mt-2 text-xl leading-relaxed">
              {tx(story.blank.before, locale)}{' '}
              <span className="inline-block min-w-16 rounded-xl bg-primary-soft px-3 text-center">{blank ? tx(story.blank.options.find((option) => option.id === blank)?.label ?? { ar: '', en: '' }, locale) : '……'}</span>{' '}
              {tx(story.blank.after, locale)}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {story.blank.options.map((option) => (
                <button key={option.id} type="button" onClick={() => chooseBlank(option.id)} className={`rounded-full px-4 py-2 font-bold ${blank === option.id && option.id === story.blank.answer ? 'bg-success text-surface' : blank === option.id ? 'bg-danger-soft text-destructive' : 'bg-sky-soft'}`}>
                  {tx(option.label, locale)}
                </button>
              ))}
            </div>
          </section>
          <section>
            <h3 className="font-extrabold">{t.questionTitle}</h3>
            <p className="mt-1 text-lg font-bold">{tx(story.question.prompt, locale)}</p>
            <div className="mt-3 grid gap-2">
              {story.question.options.map((option) => (
                <button key={option.id} type="button" onClick={() => chooseAnswer(option.id)} className={`rounded-2xl px-4 py-3 text-start font-bold ${answer === option.id && option.id === story.question.answer ? 'bg-success-soft' : answer === option.id ? 'bg-danger-soft' : 'bg-primary-soft'}`}>
                  {tx(option.label, locale)}
                </button>
              ))}
            </div>
            <button type="button" className="mt-3 font-bold text-sky-deep" onClick={() => setHint(true)}>{t.hint}</button>
            {hint ? <p className="mt-2 rounded-2xl bg-sky-soft p-3 font-bold">{tx(story.question.hint, locale)}</p> : null}
          </section>
        </aside>
      </div>
      <div className="elevated rounded-full bg-surface p-3">
        <div className="mb-1 flex justify-between text-sm font-bold"><span>{story.xp} XP</span><span>{percent}%</span></div>
        <div className="h-3 overflow-hidden rounded-full bg-primary-soft"><div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} /></div>
      </div>
    </div>
  );
}
