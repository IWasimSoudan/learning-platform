import { Cairo, Nunito, Readex_Pro } from 'next/font/google';
import { shellTranslations as arShell } from '@/locales/translations/ar/shell';
import { shellTranslations as enShell } from '@/locales/translations/en/shell';
import { getLocale } from '@/lib/locale';
import AppProviders from '@/providers/app-providers';
import type { Metadata } from 'next';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['500', '700', '800'],
  variable: '--font-cairo',
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-nunito',
});

const readex = Readex_Pro({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-readex',
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const copy = locale === 'ar' ? arShell : enShell;
  return { title: copy.appName };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className={`${cairo.variable} ${nunito.variable} ${readex.variable}`}>
      <body className="min-h-screen bg-body font-sans text-foreground antialiased">
        <AppProviders locale={locale}>{children}</AppProviders>
      </body>
    </html>
  );
}
