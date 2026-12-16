import { useProgress } from '@/lib/progress/store';

export function chime(kind: 'tap' | 'success' | 'flip') {
  if (!useProgress.getState().soundOn || typeof window === 'undefined') return;
  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = kind === 'success' ? 880 : kind === 'flip' ? 420 : 640;
  gain.gain.value = 0.035;
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.14);
  oscillator.onended = () => void context.close();
}
