'use client';

import { useEffect, useRef, useState } from 'react';

export function CursorSpotlight() {
  const spotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !finePointer) return;

    setEnabled(true);
    let rafId = 0;
    let nextX = -400;
    let nextY = -400;

    const apply = () => {
      rafId = 0;
      if (spotRef.current) {
        spotRef.current.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`;
      }
    };

    const onMove = (e: PointerEvent) => {
      nextX = e.clientX - 210;
      nextY = e.clientY - 210;
      if (!rafId) {
        rafId = window.requestAnimationFrame(apply);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      style={{ transform: 'translate3d(-400px, -400px, 0)', contain: 'layout style paint' }}
      className="pointer-events-none fixed top-0 left-0 z-30 h-[440px] w-[440px] rounded-full opacity-60 will-change-transform dark:opacity-50"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.14)_0%,rgba(91,75,255,0.10)_32%,rgba(56,189,248,0.06)_55%,rgba(251,191,36,0.03)_70%,transparent_78%)] dark:bg-[radial-gradient(circle,rgba(236,72,153,0.18)_0%,rgba(139,124,255,0.14)_34%,rgba(56,189,248,0.08)_58%,transparent_78%)]" />
    </div>
  );
}
