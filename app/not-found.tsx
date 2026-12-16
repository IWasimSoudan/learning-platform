import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <h1 className="text-3xl font-extrabold">هذه الصفحة غير موجودة</h1>
        <p className="mt-2 font-bold text-muted">This page is not here</p>
        <Link href="/" className="mt-4 inline-flex rounded-full bg-primary px-5 py-2.5 font-bold text-primary-fg">
          العودة إلى الرئيسية
        </Link>
      </div>
    </main>
  );
}
