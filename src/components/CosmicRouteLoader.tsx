'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const WARP_STREAKS = [
  { top: 0, width: '34%', color: '#ff6b4a', delay: '0s', dur: '0.38s' },
  { top: 2, width: '26%', color: '#38bdf8', delay: '0.04s', dur: '0.34s' },
  { top: 1, width: '40%', color: '#fbbf24', delay: '0.08s', dur: '0.42s' },
  { top: 3, width: '28%', color: '#10b981', delay: '0.02s', dur: '0.36s' },
  { top: 0, width: '30%', color: '#ec4899', delay: '0.06s', dur: '0.4s' },
] as const;

const ROUTE_SECTOR_LABELS: Record<string, string> = {
  '/': 'sector://home-desk',
  '/explore': 'sector://typographic-wall',
  '/skills': 'sector://periodic-nebula',
  '/experience': 'sector://commit-orbit',
  '/projects': 'sector://architecture-bay',
  '/about': 'sector://captain-log',
  '/contact': 'sector://subspace-relay',
};

/**
 * Non-blocking cosmic warp-bars pulse triggered on every route navigation
 * so every transition carries a subtle space loading cue without slowing clicks.
 */
export function CosmicRouteLoader() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const isFirstRender = useRef(true);
  const [warping, setWarping] = useState(false);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (reduced) return;

    setWarping(true);
    const timer = setTimeout(() => setWarping(false), 380);
    return () => clearTimeout(timer);
  }, [pathname, reduced]);

  const sectorLabel =
    ROUTE_SECTOR_LABELS[pathname || '/'] || `sector://${(pathname || '').replace(/^\//, '') || 'unknown'}`;

  return (
    <AnimatePresence>
      {warping && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="pointer-events-none fixed inset-x-0 top-16 z-40 overflow-hidden"
        >
          {/* Tween-style multi-color cosmic warp streaks hugging the navbar bottom edge */}
          <div className="relative h-1.5 w-full overflow-hidden">
            {WARP_STREAKS.map((streak, idx) => (
              <motion.span
                key={idx}
                initial={{ x: '-35%' }}
                animate={{ x: '135%' }}
                transition={{
                  duration: 0.36,
                  delay: Number.parseFloat(streak.delay),
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={
                  {
                    top: `${streak.top}px`,
                    width: streak.width,
                    background: `linear-gradient(90deg, transparent, ${streak.color}, transparent)`,
                  } as CSSProperties
                }
                className="absolute h-[2px] rounded-full"
              />
            ))}
          </div>

          {/* Floating compact sector jump pill */}
          <div className="mx-auto flex max-w-6xl justify-end px-4 pt-2 sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky/40 bg-obsidian/85 px-3 py-1 font-mono text-[10px] font-medium text-sky shadow-md backdrop-blur-xs">
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-coral" />
              <span>warping → {sectorLabel}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
