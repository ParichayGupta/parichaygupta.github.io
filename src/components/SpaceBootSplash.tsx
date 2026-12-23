'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { FiTerminal, FiFastForward } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { SpaceWarpField, CosmicBarLoader } from '@/components/SpaceWarpBars';

interface SpaceBootSplashProps {
  onDone: () => void;
}

export function SpaceBootSplash({ onDone }: SpaceBootSplashProps) {
  const [lineCount, setLineCount] = useState(1);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const interval = setInterval(() => {
      setLineCount((c) => {
        if (c >= PROFILE.bootLogs.length) {
          clearInterval(interval);
          return c;
        }
        return c + 1;
      });
    }, 105);

    const finishTimer = setTimeout(() => {
      onDone();
    }, 1850);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDone();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearInterval(interval);
      clearTimeout(finishTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [onDone]);

  const progressPct = Math.min(100, Math.round((lineCount / PROFILE.bootLogs.length) * 100));

  const splash = (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex h-dvh w-screen items-center justify-center overflow-hidden bg-obsidian px-4 text-chalk"
      role="status"
      aria-label="Space warp portfolio startup sequence"
    >
      {/* Radial deep-space nebula glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(91,75,255,0.22),transparent_48%),radial-gradient(circle_at_75%_65%,rgba(56,189,248,0.18),transparent_45%),radial-gradient(circle_at_55%_20%,rgba(255,107,74,0.14),transparent_40%)]"
      />

      {/* Tween.js 01_bars-inspired horizontal cosmic starlight streaks */}
      <SpaceWarpField variant="splash" />

      <div
        data-boot-card="true"
        className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/18 bg-obsidian-elevated/92 p-5 shadow-2xl backdrop-blur-md sm:p-7"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-white/75">
            <FiTerminal className="h-3.5 w-3.5 text-coral" />
            <span>universe-warp — parichay-gupta / sector 01</span>
          </div>
          <button
            type="button"
            onClick={onDone}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-coral to-berry px-3 py-1 font-mono text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            <FiFastForward className="h-3 w-3" />
            Skip [Esc]
          </button>
        </div>

        <pre className="min-h-[208px] overflow-x-auto font-mono text-[11px] leading-relaxed text-white/85 sm:min-h-[234px] sm:text-xs">
          {PROFILE.bootLogs.slice(0, lineCount).map((line, i) => {
            const isLast = line.includes('Started Parichay Gupta');
            return (
              <div
                key={i}
                className={
                  isLast
                    ? 'mt-1 font-semibold text-mint'
                    : i < 7
                      ? 'text-sky'
                      : 'text-white/75'
                }
              >
                {line}
              </div>
            );
          })}
        </pre>

        <div className="mt-4 border-t border-white/10 pt-3">
          <div className="flex items-center justify-between gap-3">
            <CosmicBarLoader
              size="sm"
              label={`Warp calibration · ${progressPct}%`}
              className="[&_span]:text-white/70"
            />
            <span className="font-mono text-[11px] text-sky">hyperspace-ready</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-coral via-sunny via-mint to-sky transition-all duration-150"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(splash, document.body);
}
