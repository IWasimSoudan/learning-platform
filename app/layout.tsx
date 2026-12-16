import { Cairo, Nunito, Readex_Pro } from 'next/font/google';
import { shellTranslations as arShell } from '@/locales/translations/ar/shell';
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

export const metadata: Metadata = { title: arShell.appName };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${nunito.variable} ${readex.variable}`}>
      <body className="min-h-screen bg-body font-sans text-foreground antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
