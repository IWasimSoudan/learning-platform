import { useProgress } from '@/lib/progress/store';
import type { Locale } from '@/lib/locale';

export function speak(text: string, locale: Locale, onWord: (index: number) => void) {
  if (!useProgress.getState().soundOn || typeof window === 'undefined' || !window.speechSynthesis) {
    return () => undefined;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = locale === 'ar' ? 'ar-SA' : 'en-US';
  utterance.rate = 0.9;
  const words = text.split(/\s+/).filter(Boolean);
  let index = 0;
  const timer = window.setInterval(() => {
    onWord(index);
    index += 1;
    if (index >= words.length) window.clearInterval(timer);
  }, locale === 'ar' ? 520 : 380);
  utterance.onend = () => {
    window.clearInterval(timer);
    onWord(-1);
  };
  window.speechSynthesis.speak(utterance);
  return () => {
    window.clearInterval(timer);
    window.speechSynthesis.cancel();
    onWord(-1);
  };
}
