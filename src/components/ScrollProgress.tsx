'use client';

import { usePathname } from 'next/navigation';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';

export function ScrollProgress() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  // On Home, the Story Mode rocket is the sole progress marker
  if (reduced || pathname === '/') return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] md:hidden">
      <motion.div
        style={{ scaleX }}
        className="relative h-full origin-left bg-gradient-to-r from-coral via-sunny via-mint to-sky"
      >
        <span className="absolute top-1/2 right-0 h-2 w-2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_2px_rgba(56,189,248,0.85)]" />
      </motion.div>
    </div>
  );
}
