'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import Hassan from '@/components/mascot/Hassan';
import { useLocale } from '@/contexts/locale-context';
import { useToast } from '@/contexts/toast-context';
import type { GamesTranslations } from '@/locales/translations/en/games';
import { useTranslations } from '@/locales/hooks/useTranslations';
import { games, letterChoices, matchPairs, orderAnswer, orderWords } from '@/lib/content/games';
import { tx } from '@/lib/content/text';
import { useProgress } from '@/lib/progress/store';
import { chime } from '@/lib/sound';

export default function GamePage() {
  const params = useParams<{ gameId: string }>();
  const game = games.find((item) => item.id === params.gameId);
  const { t } = useTranslations<GamesTranslations>('games');
  const locale = useLocale();
  const { show } = useToast();
  const award = useProgress((state) => state.award);
  const [pickedWord, setPickedWord] = useState('');
  const [matched, setMatched] = useState<string[]>([]);
  const [built, setBuilt] = useState<string[]>([]);
  const [letter, setLetter] = useState('');
  const [won, setWon] = useState(false);

  if (!t) return null;
  if (!game) return <p className="rounded-3xl bg-surface p-6 font-bold">{t.missing}</p>;

  function succeed() {
    setWon(true);
    chime('success');
    show(t?.success ?? '');
    award(`game:${game?.id}`, game?.xp ?? 0);
  }

  function chooseWord(id: string) {
    if (matched.includes(id)) return;
    setPickedWord(id);
    chime('tap');
  }

  function choosePicture(id: string) {
    if (!pickedWord || matched.includes(id)) return;
    if (pickedWord === id) {
      const next = [...matched, id];
      setMatched(next);
      setPickedWord('');
      chime('success');
      if (next.length === matchPairs.length) succeed();
      return;
    }
    chime('tap');
    show(t?.retry ?? '');
    setPickedWord('');
  }

  return (
    <div className="space-y-4">
      <Link href="/games" className="font-bold text-primary">{t.back}</Link>
      <div className="elevated rounded-[28px] border border-border bg-surface p-5">
        <div className="flex items-center gap-3">
          <Hassan pose={won ? 'celebrate' : 'thinking'} className="h-28 w-24" />
          <div>
            <h1 className="text-3xl font-extrabold">{tx(game.title, locale)}</h1>
            <p className="font-bold text-muted">{game.id === 'match' ? t.matchHelp : game.id === 'order' ? t.orderHelp : t.letterHelp}</p>
          </div>
        </div>
        {game.id === 'match' ? (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              {matchPairs.map((pair) => (
                <button key={pair.id} type="button" disabled={matched.includes(pair.id)} onClick={() => chooseWord(pair.id)} className={`rounded-2xl px-4 py-3 text-lg font-bold ${matched.includes(pair.id) ? 'bg-success-soft' : pickedWord === pair.id ? 'bg-primary text-primary-fg' : 'bg-primary-soft'}`}>
                  {tx(pair.word, locale)}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {matchPairs.map((pair) => (
                <button key={pair.id} type="button" disabled={matched.includes(pair.id)} onClick={() => choosePicture(pair.id)} className="rounded-2xl bg-sky-soft py-6 text-4xl disabled:opacity-40">
                  {pair.emoji}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        {game.id === 'order' ? (
          <div className="mt-5 space-y-4">
            <p className="min-h-14 rounded-2xl bg-primary-soft p-4 text-xl font-bold">
              {built.map((id) => tx(orderWords.find((word) => word.id === id)?.label ?? { ar: '', en: '' }, locale)).join(' ')}
            </p>
            <div className="flex flex-wrap gap-2">
              {orderWords.filter((word) => !built.includes(word.id)).map((word) => (
                <button key={word.id} type="button" onClick={() => { setBuilt([...built, word.id]); chime('tap'); }} className="rounded-full bg-sky-soft px-4 py-2 text-lg font-bold">
                  {tx(word.label, locale)}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" className="rounded-full border border-border px-4 py-2 font-bold" onClick={() => setBuilt([])}>{t.clear}</button>
              <button
                type="button"
                className="rounded-full bg-primary px-4 py-2 font-bold text-primary-fg"
                onClick={() => {
                  if (built.join() === orderAnswer.join()) succeed();
                  else show(t.retry);
                }}
              >
                {t.check}
              </button>
            </div>
          </div>
        ) : null}
        {game.id === 'letter' ? (
          <div className="mt-5 space-y-4">
            <p className="font-story text-4xl font-bold">{t.prompt}{letter === 'lam' ? 'ل' : 'ـ'}</p>
            <div className="flex gap-2">
              {letterChoices.map((choice) => (
                <button key={choice.id} type="button" onClick={() => setLetter(choice.id)} className={`size-14 rounded-2xl text-2xl font-extrabold ${letter === choice.id ? 'bg-primary text-primary-fg' : 'bg-primary-soft'}`}>
                  {choice.label}
                </button>
              ))}
            </div>
            <button type="button" className="rounded-full bg-primary px-4 py-2 font-bold text-primary-fg" onClick={() => (letter === 'lam' ? succeed() : show(t.retry))}>{t.check}</button>
          </div>
        ) : null}
        {won ? <button type="button" className="mt-4 font-bold text-primary" onClick={() => { setWon(false); setMatched([]); setBuilt([]); setLetter(''); }}>{t.again}</button> : null}
      </div>
    </div>
  );
}
