'use client';

import { usePathname } from 'next/navigation';
import { LocaleProvider } from '@/contexts/LocaleContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import Chatbot from '@/app/_components/Chatbot';

export default function FrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isOhunRoute = pathname?.includes('/ohun');

  if (isOhunRoute) {
    return <LocaleProvider locale="fr">{children}</LocaleProvider>;
  }

  return (
    <LocaleProvider locale="fr">
      <div className="theme-shell relative z-[1] flex min-h-screen flex-col theme-page">
        <div
          className="pointer-events-none fixed inset-0 z-0 bg-grid-light opacity-20 dark:hidden"
          aria-hidden
        />
        <div
          className="pointer-events-none fixed inset-0 z-0 hidden bg-grid-dark opacity-[0.4] dark:block"
          aria-hidden
        />
        <Navbar />
        <main className="relative z-[1] flex-1">{children}</main>
        <Footer />
        <Chatbot />
      </div>
    </LocaleProvider>
  );
} 