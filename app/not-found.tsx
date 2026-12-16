import Link from 'next/link';
import { getLocale } from '@/lib/locale';

export default async function NotFound() {
  const locale = await getLocale();
  const title = locale === 'ar' ? 'هذه الصفحة غير موجودة' : 'This page is not here';
  const back = locale === 'ar' ? 'العودة إلى الرئيسية' : 'Back home';
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <h1 className="text-3xl font-extrabold">{title}</h1>
        <Link href="/" className="mt-4 inline-flex rounded-full bg-primary px-5 py-2.5 font-bold text-primary-fg">{back}</Link>
      </div>
    </main>
  );
}
