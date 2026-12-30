'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const WARP_STREAKS = [
  { top: 0, width: '34%', color: '#ff6b4a', delay: '0s' },
  { top: 2, width: '26%', color: '#38bdf8', delay: '0.03s' },
  { top: 1, width: '40%', color: '#fbbf24', delay: '0.06s' },
  { top: 3, width: '28%', color: '#10b981', delay: '0.02s' },
] as const;

/**
 * Lightweight <320ms starlight streak pulse on route changes without blocking or sector-banner clutter.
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
    const timer = setTimeout(() => setWarping(false), 320);
    return () => clearTimeout(timer);
  }, [pathname, reduced]);

  return (
    <AnimatePresence>
      {warping && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1 }}
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 overflow-hidden"
        >
          {WARP_STREAKS.map((streak, idx) => (
            <motion.span
              key={idx}
              initial={{ x: '-35%' }}
              animate={{ x: '135%' }}
              transition={{
                duration: 0.3,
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
