import type { Copy } from '@/lib/content/text';

export type BoardId = 'week' | 'month' | 'class' | 'school';

export type BoardRow = {
  id: string;
  name: string;
  score: number;
  title?: Copy;
  bonus?: number;
  tone: 'gold' | 'silver' | 'bronze' | 'sky' | 'primary' | 'success' | 'wood';
};

const titles = {
  smart: { ar: 'قارئة ذكية', en: 'Smart Reader' },
  lover: { ar: 'محب القصص', en: 'Story Lover' },
};

export const boards: Record<BoardId, BoardRow[]> = {
  week: [
    { id: 'ahmad', name: 'أحمد خالد', score: 1250, tone: 'gold' },
    { id: 'mariam', name: 'مريم سعيد', score: 1080, tone: 'silver' },
    { id: 'yousef', name: 'يوسف عمر', score: 950, tone: 'bronze' },
    { id: 'sara', name: 'سارة علي', score: 840, title: titles.smart, tone: 'sky' },
    { id: 'me', name: 'حسين', score: 720, title: titles.lover, bonus: 50, tone: 'primary' },
    { id: 'fatima', name: 'فاطمة أحمد', score: 680, tone: 'success' },
    { id: 'ziad', name: 'زياد كريم', score: 620, tone: 'wood' },
    { id: 'layla', name: 'ليلى محمد', score: 590, tone: 'sky' },
  ],
  month: [
    { id: 'ahmad', name: 'أحمد خالد', score: 2400, tone: 'gold' },
    { id: 'sara', name: 'سارة علي', score: 2210, title: titles.smart, tone: 'sky' },
    { id: 'mariam', name: 'مريم سعيد', score: 2100, tone: 'silver' },
    { id: 'me', name: 'حسين', score: 1980, title: titles.lover, bonus: 80, tone: 'primary' },
    { id: 'yousef', name: 'يوسف عمر', score: 1900, tone: 'bronze' },
    { id: 'fatima', name: 'فاطمة أحمد', score: 1760, tone: 'success' },
    { id: 'ziad', name: 'زياد كريم', score: 1600, tone: 'wood' },
    { id: 'layla', name: 'ليلى محمد', score: 1540, tone: 'sky' },
  ],
  class: [
    { id: 'me', name: 'حسين', score: 430, title: titles.lover, bonus: 20, tone: 'primary' },
    { id: 'sara', name: 'سارة علي', score: 410, title: titles.smart, tone: 'sky' },
    { id: 'yousef', name: 'يوسف عمر', score: 390, tone: 'bronze' },
    { id: 'fatima', name: 'فاطمة أحمد', score: 360, tone: 'success' },
    { id: 'ziad', name: 'زياد كريم', score: 340, tone: 'wood' },
    { id: 'layla', name: 'ليلى محمد', score: 300, tone: 'sky' },
  ],
  school: [
    { id: 'mariam', name: 'مريم سعيد', score: 5400, tone: 'silver' },
    { id: 'ahmad', name: 'أحمد خالد', score: 5300, tone: 'gold' },
    { id: 'sara', name: 'سارة علي', score: 5100, title: titles.smart, tone: 'sky' },
    { id: 'yousef', name: 'يوسف عمر', score: 4700, tone: 'bronze' },
    { id: 'fatima', name: 'فاطمة أحمد', score: 4500, tone: 'success' },
    { id: 'ziad', name: 'زياد كريم', score: 4300, tone: 'wood' },
    { id: 'layla', name: 'ليلى محمد', score: 4100, tone: 'sky' },
    { id: 'me', name: 'حسين', score: 3900, title: titles.lover, tone: 'primary' },
  ],
};
