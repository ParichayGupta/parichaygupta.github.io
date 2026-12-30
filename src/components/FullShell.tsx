'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'motion/react';
import { useTheme } from '@/context/ThemeContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';
import { CursorSpotlight } from '@/components/CursorSpotlight';
import { CommandPalette } from '@/components/CommandPalette';
import { RecruiterView } from '@/components/RecruiterView';
import { SpaceBootSplash } from '@/components/SpaceBootSplash';
import { SpaceAmbience } from '@/components/SpaceAmbience';
import { CosmicRouteLoader } from '@/components/CosmicRouteLoader';
import { FLIGHT_STOPS, getFlightStopIndex } from '@/lib/flightPath';

interface FullShellProps {
  children: ReactNode;
  onSwitchToMinimal: () => void;
}

/**
 * Full cosmic portfolio chrome (code-split away from /minimal so /minimal loads none of these effects).
 */
export function FullShell({ children, onSwitchToMinimal }: FullShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();
  const { recruiterMode } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showBoot, setShowBoot] = useState(false);
  const activeRouteRef = useRef<string | null>(pathname);

  useEffect(() => {
    activeRouteRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.sessionStorage.getItem('pg_boot_seen')) {
      setShowBoot(true);
    }
  }, []);

  const finishBoot = () => {
    window.sessionStorage.setItem('pg_boot_seen', '1');
    window.sessionStorage.setItem('pg_orbit_entered', '1');
    setShowBoot(false);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  // Global Cmd/Ctrl+K command palette + Left/Right Arrow Flight Path navigation (ignored while typing)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (paletteOpen || recruiterMode || showBoot) return;

      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable ||
          target.closest('input, textarea, select, [contenteditable="true"], [role="textbox"], [role="dialog"][aria-modal="true"]')
        ) {
          return;
        }
      }

      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;

      const currentIdx = getFlightStopIndex(activeRouteRef.current ?? pathname);
      if (currentIdx < 0) return;

      e.preventDefault();
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      const nextIdx = (currentIdx + delta + FLIGHT_STOPS.length) % FLIGHT_STOPS.length;
      const nextTo = FLIGHT_STOPS[nextIdx].to;
      activeRouteRef.current = nextTo;
      router.push(nextTo);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pathname, router, paletteOpen, recruiterMode, showBoot]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col bg-[#fbf7ff] dark:bg-[#090714]">
        <AnimatePresence>
          {showBoot && !recruiterMode && <SpaceBootSplash onDone={finishBoot} />}
        </AnimatePresence>

        {!recruiterMode && <SpaceAmbience />}
        {!recruiterMode && <ScrollProgress />}
        {!recruiterMode && <CosmicRouteLoader />}
        {!recruiterMode && <CursorSpotlight />}
        <Navbar
          onOpenCommandPalette={() => setPaletteOpen(true)}
          onSwitchToMinimal={onSwitchToMinimal}
          homeHintsReady={!showBoot && !recruiterMode}
        />

        {recruiterMode ? (
          <div className="relative z-10 flex-1">
            <RecruiterView />
          </div>
        ) : (
          <main className="relative z-10 flex-1">
            <div
              key={pathname}
              className={reduced ? '' : 'animate-page-enter'}
            >
              {children}
            </div>
          </main>
        )}

        <Footer />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      </div>
    </MotionConfig>
  );
}
