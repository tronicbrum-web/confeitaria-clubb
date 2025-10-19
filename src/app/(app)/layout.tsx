'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useUser } from '@/firebase';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FullScreenLoader } from '@/components/shared/FullScreenLoader';

export default function AppLayout({ children }: { children: ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return <FullScreenLoader />;
  }

  const noHeaderPaths = ['/store', '/offers'];
  const showHeader = !noHeaderPaths.some(path => pathname.startsWith(path)) && !pathname.startsWith('/courses/');

  return (
    <div className="flex min-h-screen flex-col">
      {showHeader && <Header />}
      <main className={`flex-1 animate-fade-in ${showHeader ? 'pt-16' : ''}`}>{children}</main>
      <Footer />
    </div>
  );
}
