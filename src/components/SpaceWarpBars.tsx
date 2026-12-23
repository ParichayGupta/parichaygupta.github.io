'use client';

import type { CSSProperties } from 'react';
import { useReducedMotion } from 'motion/react';

const SPACE_PALETTE = [
  '#ff6b4a', // coral
  '#5b4bff', // cosmic indigo
  '#38bdf8', // nebula sky
  '#fbbf24', // solar amber
  '#10b981', // aurora mint
  '#ec4899', // nova berry
  '#8b7cff', // violet star
  '#a5f3fc', // starlight cyan
] as const;

function createSeededRng(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

interface WarpBarSpec {
  id: number;
  topPct: number;
  leftPct: number;
  widthPx: number;
  heightPx: number;
  fromVw: number;
  toVw: number;
  durationSec: number;
  delaySec: number;
  color: string;
}

interface StarSpec {
  id: number;
  topPct: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  color: string;
}

function buildWarpBars(count: number, seed: number, spreadVw: number): WarpBarSpec[] {
  const rand = createSeededRng(seed);
  const bars: WarpBarSpec[] = [];
  for (let i = 0; i < count; i++) {
    const startShift = (rand() - rand()) * spreadVw;
    const endShift = (rand() - rand()) * spreadVw;
    bars.push({
      id: i,
      topPct: Math.round(rand() * 98 * 100) / 100,
      leftPct: Math.round(rand() * 88 * 100) / 100,
      widthPx: Math.round(42 + rand() * 92),
      heightPx: Math.round((1.5 + rand() * 1.4) * 10) / 10,
      fromVw: Math.round(startShift * 10) / 10,
      toVw: Math.round(endShift * 10) / 10,
      durationSec: Math.round((2.2 + rand() * 2.4) * 100) / 100,
      delaySec: Math.round(-rand() * 4 * 100) / 100,
      color: SPACE_PALETTE[Math.floor(rand() * SPACE_PALETTE.length)],
    });
  }
  return bars;
}

function buildStars(count: number, seed: number): StarSpec[] {
  const rand = createSeededRng(seed);
  const stars: StarSpec[] = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      id: i,
      topPct: Math.round(rand() * 98 * 100) / 100,
      leftPct: Math.round(rand() * 98 * 100) / 100,
      sizePx: Math.round((1.5 + rand() * 2) * 10) / 10,
      durationSec: Math.round((2.4 + rand() * 3.2) * 100) / 100,
      delaySec: Math.round(-rand() * 3 * 100) / 100,
      color: SPACE_PALETTE[Math.floor(rand() * SPACE_PALETTE.length)],
    });
  }
  return stars;
}

const SPLASH_BARS = buildWarpBars(110, 4219, 28);
const SPLASH_STARS = buildStars(52, 8813);
const AMBIENT_BARS = buildWarpBars(18, 9137, 20);
const AMBIENT_STARS = buildStars(24, 3371);

interface SpaceWarpFieldProps {
  variant?: 'splash' | 'ambient';
  className?: string;
}

/**
 * Horizontal cosmic light-bars inspired by tween.js 01_bars.html, styled as
 * hyperspace starlight streaks in the portfolio's cosmic color palette.
 */
export function SpaceWarpField({ variant = 'splash', className = '' }: SpaceWarpFieldProps) {
  const reduced = useReducedMotion();
  const bars = variant === 'splash' ? SPLASH_BARS : AMBIENT_BARS;
  const stars = variant === 'splash' ? SPLASH_STARS : AMBIENT_STARS;
  const minOp = variant === 'splash' ? 0.25 : 0.22;
  const maxOp = variant === 'splash' ? 0.92 : 0.65;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {stars.map((star) => (
        <span
          key={`star-${star.id}`}
          style={
            {
              top: `${star.topPct}%`,
              left: `${star.leftPct}%`,
              width: `${star.sizePx}px`,
              height: `${star.sizePx}px`,
              backgroundColor: star.color,
              '--twinkle-dur': `${star.durationSec}s`,
              '--twinkle-delay': `${star.delaySec}s`,
            } as CSSProperties
          }
          className={`absolute rounded-full ${reduced ? 'opacity-40' : 'animate-cosmic-twinkle'}`}
        />
      ))}

      {bars.map((bar) => (
        <span
          key={`bar-${bar.id}`}
          style={
            {
              top: `${bar.topPct}%`,
              left: `${bar.leftPct}%`,
              width: `${bar.widthPx}px`,
              height: `${bar.heightPx}px`,
              background: `linear-gradient(90deg, transparent, ${bar.color}, transparent)`,
              '--warp-from': `${bar.fromVw}vw`,
              '--warp-to': `${bar.toVw}vw`,
              '--warp-dur': `${bar.durationSec}s`,
              '--warp-delay': `${bar.delaySec}s`,
              '--warp-min-op': String(minOp),
              '--warp-max-op': String(maxOp),
            } as CSSProperties
          }
          className={`absolute rounded-full ${reduced ? 'opacity-35' : 'animate-space-warp-bar'}`}
        />
      ))}
    </div>
  );
}

const MINI_BARS = [
  { width: 32, from: '-10px', to: '18px', dur: '1.15s', delay: '0s', color: '#ff6b4a' },
  { width: 44, from: '14px', to: '-14px', dur: '1.4s', delay: '-0.4s', color: '#38bdf8' },
  { width: 26, from: '-16px', to: '12px', dur: '1.05s', delay: '-0.7s', color: '#fbbf24' },
  { width: 38, from: '10px', to: '-16px', dur: '1.3s', delay: '-0.2s', color: '#5b4bff' },
  { width: 28, from: '-12px', to: '16px', dur: '1.2s', delay: '-0.9s', color: '#10b981' },
  { width: 34, from: '12px', to: '-10px', dur: '1.5s', delay: '-0.5s', color: '#ec4899' },
] as const;

interface CosmicBarLoaderProps {
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Compact inline space warp-bars loader with an orbital ring, used across
 * route fallbacks, filters, drawers, and API dispatches.
 */
export function CosmicBarLoader({
  label = 'Calibrating starlight...',
  size = 'md',
  className = '',
}: CosmicBarLoaderProps) {
  const reduced = useReducedMotion();
  const isSm = size === 'sm';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <div
        aria-hidden="true"
        className={`relative flex shrink-0 items-center justify-center rounded-full border border-sky/40 bg-obsidian/5 dark:bg-white/5 ${
          isSm ? 'h-5 w-5' : 'h-8 w-8'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r from-coral to-sunny ${
            isSm ? '' : 'h-2.5 w-2.5'
          }`}
        />
        <span
          className={`absolute inset-0 rounded-full border border-dashed border-accent/60 ${
            reduced ? '' : 'animate-cosmic-orbit'
          }`}
        >
          <span
            className={`absolute -top-0.5 left-1/2 -translate-x-1/2 rounded-full bg-sky ${
              isSm ? 'h-1 w-1' : 'h-1.5 w-1.5'
            }`}
          />
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <div
          aria-hidden="true"
          className={`relative overflow-hidden ${isSm ? 'h-2.5 w-24' : 'h-3.5 w-36'}`}
        >
          {(isSm ? MINI_BARS.slice(0, 4) : MINI_BARS).map((bar, idx) => (
            <span
              key={idx}
              style={
                {
                  top: `${idx * (isSm ? 2.5 : 2.3)}px`,
                  left: '26%',
                  width: `${isSm ? Math.round(bar.width * 0.72) : bar.width}px`,
                  height: '2px',
                  background: `linear-gradient(90deg, transparent, ${bar.color}, transparent)`,
                  '--warp-from': bar.from,
                  '--warp-to': bar.to,
                  '--warp-dur': bar.dur,
                  '--warp-delay': bar.delay,
                  '--warp-min-op': '0.45',
                  '--warp-max-op': '1',
                } as CSSProperties
              }
              className={`absolute rounded-full ${reduced ? '' : 'animate-space-warp-bar'}`}
            />
          ))}
        </div>
        {label && (
          <span
            className={`font-mono text-black/65 dark:text-white/70 ${
              isSm ? 'text-[10px]' : 'text-xs'
            }`}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
