'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, MotionConfig } from 'motion/react';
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

interface FullShellProps {
  children: ReactNode;
  onSwitchToMinimal: () => void;
}

/**
 * Full cosmic portfolio chrome (code-split away from /minimal so /minimal loads none of these effects).
 */
export function FullShell({ children, onSwitchToMinimal }: FullShellProps) {
  const pathname = usePathname();
  const { recruiterMode } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showBoot, setShowBoot] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.sessionStorage.getItem('pg_boot_seen')) {
      setShowBoot(true);
    }
  }, []);

  const finishBoot = () => {
    window.sessionStorage.setItem('pg_boot_seen', '1');
    setShowBoot(false);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
            <div key={pathname} className="animate-page-enter">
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
