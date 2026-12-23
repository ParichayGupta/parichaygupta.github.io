'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { usePathname, useRouter } from 'next/navigation';
import { ThemeProvider } from '@/context/ThemeContext';
import { MinimalShell } from '@/components/MinimalShell';

const MODE_STORAGE_KEY = 'pg_portfolio_mode';

const FullShell = dynamic(
  () => import('@/components/FullShell').then((mod) => mod.FullShell),
  { ssr: true }
);

const FULL_TO_MINIMAL_ROUTE: Record<string, string> = {
  '/': '/minimal',
  '/explore': '/minimal/explore',
  '/skills': '/minimal/skills',
  '/experience': '/minimal/experience',
  '/projects': '/minimal/projects',
  '/about': '/minimal/about',
  '/contact': '/minimal/contact',
};

function toMinimalRoute(pathname: string | null): string {
  if (!pathname) return '/minimal';
  return FULL_TO_MINIMAL_ROUTE[pathname] || '/minimal';
}

function toFullRoute(pathname: string | null): string {
  if (!pathname || pathname === '/minimal') return '/';
  const candidate = pathname.replace(/^\/minimal/, '') || '/';
  return candidate in FULL_TO_MINIMAL_ROUTE ? candidate : '/';
}

function ShellRouter({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isMinimal = pathname === '/minimal' || Boolean(pathname?.startsWith('/minimal/'));
  const [fadingOut, setFadingOut] = useState(false);

  // Sync & honor visitor's stored version preference
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isMinimal) {
      window.localStorage.setItem(MODE_STORAGE_KEY, 'minimal');
    } else if (pathname === '/') {
      const saved = window.localStorage.getItem(MODE_STORAGE_KEY);
      if (saved === 'minimal') {
        router.replace('/minimal');
      }
    }
  }, [isMinimal, pathname, router]);

  useEffect(() => {
    setFadingOut(false);
  }, [pathname]);

  const switchMode = useCallback(
    (targetMode: 'minimal' | 'full', targetRoute: string) => {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(MODE_STORAGE_KEY, targetMode);
      }
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        router.push(targetRoute);
        return;
      }
      setFadingOut(true);
      setTimeout(() => {
        router.push(targetRoute);
      }, 140);
    },
    [router]
  );

  return (
    <div
      className={`transition-opacity duration-150 ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {isMinimal ? (
        <MinimalShell onSwitchToFull={() => switchMode('full', toFullRoute(pathname))}>
          {children}
        </MinimalShell>
      ) : (
        <FullShell onSwitchToMinimal={() => switchMode('minimal', toMinimalRoute(pathname))}>
          {children}
        </FullShell>
      )}
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ShellRouter>{children}</ShellRouter>
    </ThemeProvider>
  );
}
