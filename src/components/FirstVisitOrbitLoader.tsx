'use client';

import { useEffect, useState } from 'react';
import { CosmicBarLoader } from '@/components/SpaceWarpBars';

const ORBIT_ENTERED_KEY = 'pg_orbit_entered';

/**
 * Displays the "Entering next orbit..." splash on first visit only;
 * subsequent route transitions stay crisp with no repeated loading screen.
 */
export function FirstVisitOrbitLoader() {
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const seen =
        window.sessionStorage.getItem(ORBIT_ENTERED_KEY) === '1' ||
        window.sessionStorage.getItem('pg_boot_seen') === '1';
      if (!seen) {
        setShowSplash(true);
        window.sessionStorage.setItem(ORBIT_ENTERED_KEY, '1');
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  if (!showSplash) {
    return <div className="min-h-[60vh]" aria-hidden="true" />;
  }

  return (
    <div className="bg-notebook-grid flex min-h-[60vh] items-center justify-center px-4">
      <div className="sticker-shadow rounded-3xl border border-black/12 bg-white/95 px-6 py-5 dark:border-white/15 dark:bg-obsidian-elevated/95">
        <CosmicBarLoader label="Entering next orbit..." />
      </div>
    </div>
  );
}
