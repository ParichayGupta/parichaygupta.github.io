'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

export type CosmicCelestial = 'planet' | 'moon' | 'comet' | 'rocket' | 'galaxy' | 'satellite';
export type CosmicAccent = 'amber' | 'cyan' | 'rose' | 'emerald' | 'indigo' | 'coral';

export interface CosmicAccentPalette {
  borderGrad: string;
  surface: string;
  nebula: string;
  hoverGlow: string;
  badgeCls: string;
  numCls: string;
  starCls: string;
  primary: string;
  secondary: string;
}

export const COSMIC_ACCENTS: Record<CosmicAccent, CosmicAccentPalette> = {
  amber: {
    borderGrad: 'from-amber-400 via-orange-500 to-yellow-400',
    surface:
      'from-amber-50/95 via-white to-orange-50/90 text-ink dark:from-[#0e0b29] dark:via-[#191339] dark:to-[#1a1026] dark:text-white',
    nebula: 'radial-gradient(circle at 84% 20%, rgba(245, 158, 11, 0.24), transparent 62%)',
    hoverGlow: '0 16px 36px -8px rgba(245, 158, 11, 0.34)',
    badgeCls:
      'border-amber-500/30 bg-amber-500/14 text-amber-800 dark:border-amber-300/30 dark:bg-amber-400/18 dark:text-amber-200',
    numCls: 'text-amber-600 dark:text-amber-300',
    starCls: 'bg-amber-500/55 dark:bg-white/80',
    primary: '#d97706',
    secondary: '#ea580c',
  },
  cyan: {
    borderGrad: 'from-cyan-400 via-sky-500 to-indigo-400',
    surface:
      'from-sky-50/95 via-white to-indigo-50/90 text-ink dark:from-[#0c0d2b] dark:via-[#11193b] dark:to-[#0a182e] dark:text-white',
    nebula: 'radial-gradient(circle at 84% 20%, rgba(14, 165, 233, 0.24), transparent 62%)',
    hoverGlow: '0 16px 36px -8px rgba(14, 165, 233, 0.34)',
    badgeCls:
      'border-sky-500/30 bg-sky-500/12 text-sky-800 dark:border-sky-300/30 dark:bg-sky-400/18 dark:text-sky-200',
    numCls: 'text-sky-600 dark:text-sky-300',
    starCls: 'bg-sky-500/55 dark:bg-white/80',
    primary: '#0284c7',
    secondary: '#4f46e5',
  },
  rose: {
    borderGrad: 'from-pink-500 via-fuchsia-500 to-amber-400',
    surface:
      'from-pink-50/95 via-white to-fuchsia-50/90 text-ink dark:from-[#160b2c] dark:via-[#22103b] dark:to-[#1a0d29] dark:text-white',
    nebula: 'radial-gradient(circle at 84% 20%, rgba(236, 72, 153, 0.22), transparent 62%)',
    hoverGlow: '0 16px 36px -8px rgba(236, 72, 153, 0.34)',
    badgeCls:
      'border-pink-500/30 bg-pink-500/12 text-pink-800 dark:border-pink-300/30 dark:bg-pink-400/18 dark:text-pink-200',
    numCls: 'text-pink-600 dark:text-pink-300',
    starCls: 'bg-pink-500/55 dark:bg-white/80',
    primary: '#db2777',
    secondary: '#d97706',
  },
  emerald: {
    borderGrad: 'from-emerald-400 via-teal-400 to-sky-400',
    surface:
      'from-emerald-50/95 via-white to-cyan-50/90 text-ink dark:from-[#091826] dark:via-[#0d2233] dark:to-[#0a1426] dark:text-white',
    nebula: 'radial-gradient(circle at 84% 20%, rgba(16, 185, 129, 0.22), transparent 62%)',
    hoverGlow: '0 16px 36px -8px rgba(16, 185, 129, 0.34)',
    badgeCls:
      'border-emerald-500/30 bg-emerald-500/12 text-emerald-800 dark:border-emerald-300/30 dark:bg-emerald-400/18 dark:text-emerald-200',
    numCls: 'text-emerald-600 dark:text-emerald-300',
    starCls: 'bg-emerald-500/55 dark:bg-white/80',
    primary: '#059669',
    secondary: '#0284c7',
  },
  indigo: {
    borderGrad: 'from-indigo-400 via-violet-500 to-sky-400',
    surface:
      'from-indigo-50/95 via-white to-violet-50/90 text-ink dark:from-[#0f0c2e] dark:via-[#181242] dark:to-[#0c1430] dark:text-white',
    nebula: 'radial-gradient(circle at 84% 20%, rgba(99, 102, 241, 0.24), transparent 62%)',
    hoverGlow: '0 16px 36px -8px rgba(99, 102, 241, 0.36)',
    badgeCls:
      'border-indigo-500/30 bg-indigo-500/12 text-indigo-800 dark:border-violet-300/30 dark:bg-violet-400/18 dark:text-violet-200',
    numCls: 'text-indigo-600 dark:text-violet-300',
    starCls: 'bg-indigo-500/55 dark:bg-white/80',
    primary: '#6366f1',
    secondary: '#0ea5e9',
  },
  coral: {
    borderGrad: 'from-orange-400 via-rose-500 to-violet-500',
    surface:
      'from-orange-50/95 via-white to-rose-50/90 text-ink dark:from-[#190d26] dark:via-[#221030] dark:to-[#121029] dark:text-white',
    nebula: 'radial-gradient(circle at 84% 20%, rgba(255, 107, 74, 0.24), transparent 62%)',
    hoverGlow: '0 16px 36px -8px rgba(255, 107, 74, 0.36)',
    badgeCls:
      'border-orange-500/30 bg-orange-500/12 text-orange-800 dark:border-orange-300/30 dark:bg-orange-400/18 dark:text-orange-200',
    numCls: 'text-orange-600 dark:text-orange-300',
    starCls: 'bg-orange-500/55 dark:bg-white/80',
    primary: '#ea580c',
    secondary: '#db2777',
  },
};

export const CARD_STARS = [
  { x: '12%', y: '22%', s: 2, delay: '0s' },
  { x: '34%', y: '14%', s: 2.5, delay: '0.6s' },
  { x: '62%', y: '18%', s: 2, delay: '1.2s' },
  { x: '22%', y: '78%', s: 2, delay: '1.7s' },
  { x: '52%', y: '84%', s: 2.5, delay: '0.9s' },
  { x: '84%', y: '72%', s: 2, delay: '0.3s' },
] as const;

export function CelestialBackdrop({
  celestial,
  palette,
  reduced,
}: {
  celestial: CosmicCelestial;
  palette: CosmicAccentPalette;
  reduced: boolean | null;
}) {
  const animSpin = reduced ? '' : 'kpi-celestial-orbit';
  const animDrift = reduced ? '' : 'kpi-celestial-float';

  switch (celestial) {
    case 'planet':
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={`h-24 w-24 ${animDrift}`}>
          <circle
            cx="48"
            cy="48"
            r="21"
            fill={palette.primary}
            fillOpacity="0.22"
            stroke={palette.primary}
            strokeWidth="2.2"
          />
          <circle cx="41" cy="42" r="5" fill="#ffffff" fillOpacity="0.45" />
          <ellipse
            cx="48"
            cy="48"
            rx="40"
            ry="13"
            transform="rotate(-24 48 48)"
            stroke={palette.secondary}
            strokeWidth="2.4"
            strokeDasharray="6 3"
          />
          <circle cx="80" cy="34" r="3" fill={palette.secondary} fillOpacity="0.85" />
        </svg>
      );

    case 'moon':
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={`h-24 w-24 ${animSpin}`}>
          <circle
            cx="48"
            cy="48"
            r="36"
            stroke={palette.primary}
            strokeOpacity="0.38"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          <circle
            cx="48"
            cy="48"
            r="13"
            fill={palette.secondary}
            fillOpacity="0.24"
            stroke={palette.secondary}
            strokeWidth="1.8"
          />
          <g>
            <circle cx="80" cy="34" r="9.5" fill={palette.primary} fillOpacity="0.82" />
            <circle cx="77" cy="31" r="2.2" fill="#0f172a" fillOpacity="0.28" />
            <circle cx="83" cy="37" r="1.5" fill="#0f172a" fillOpacity="0.25" />
          </g>
        </svg>
      );

    case 'comet':
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={`h-24 w-24 ${animDrift}`}>
          <path
            d="M14 78 L66 26 M24 84 L70 34 M8 64 L58 20"
            stroke={palette.primary}
            strokeWidth="2.5"
            strokeOpacity="0.52"
            strokeLinecap="round"
          />
          <circle cx="68" cy="28" r="13" fill={palette.primary} fillOpacity="0.26" />
          <circle cx="68" cy="28" r="7.5" fill="#ffffff" fillOpacity="0.92" />
          <circle cx="68" cy="28" r="4" fill={palette.secondary} />
        </svg>
      );

    case 'rocket':
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={`h-24 w-24 ${animDrift}`}>
          <g transform="rotate(34 48 48)">
            <path
              d="M48 14 C57 26 59 44 56 62 H40 C37 44 39 26 48 14 Z"
              fill={palette.primary}
              fillOpacity="0.26"
              stroke={palette.primary}
              strokeWidth="2.2"
            />
            <circle
              cx="48"
              cy="36"
              r="5"
              fill="#ffffff"
              fillOpacity="0.9"
              stroke={palette.primary}
              strokeWidth="1.2"
            />
            <path d="M40 50 L31 64 L40 60 Z" fill={palette.secondary} fillOpacity="0.82" />
            <path d="M56 50 L65 64 L56 60 Z" fill={palette.secondary} fillOpacity="0.82" />
            <path d="M44 63 L48 80 L52 63" stroke={palette.secondary} strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'galaxy':
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={`h-24 w-24 ${animSpin}`}>
          <ellipse
            cx="48"
            cy="48"
            rx="34"
            ry="16"
            transform="rotate(-28 48 48)"
            stroke={palette.primary}
            strokeWidth="2.2"
            strokeOpacity="0.6"
          />
          <ellipse
            cx="48"
            cy="48"
            rx="22"
            ry="10"
            transform="rotate(-28 48 48)"
            stroke={palette.secondary}
            strokeWidth="2"
            strokeOpacity="0.72"
          />
          <circle cx="48" cy="48" r="8" fill={palette.primary} fillOpacity="0.8" />
          <circle cx="24" cy="60" r="2.2" fill={palette.secondary} />
          <circle cx="72" cy="36" r="2.2" fill={palette.primary} />
        </svg>
      );

    case 'satellite':
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={`h-24 w-24 ${animDrift}`}>
          <g transform="rotate(-25 48 48)">
            <rect
              x="40"
              y="40"
              width="16"
              height="16"
              rx="3"
              fill={palette.primary}
              fillOpacity="0.32"
              stroke={palette.primary}
              strokeWidth="1.9"
            />
            <rect
              x="14"
              y="42"
              width="21"
              height="12"
              rx="2"
              fill={palette.secondary}
              fillOpacity="0.34"
              stroke={palette.primary}
              strokeWidth="1.8"
            />
            <rect
              x="61"
              y="42"
              width="21"
              height="12"
              rx="2"
              fill={palette.secondary}
              fillOpacity="0.34"
              stroke={palette.primary}
              strokeWidth="1.8"
            />
            <path d="M48 56 L48 68" stroke={palette.primary} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M40 73 A11 11 0 0 0 56 73" stroke={palette.primary} strokeWidth="2" strokeLinecap="round" />
            <path d="M35 79 A17 17 0 0 0 61 79" stroke={palette.secondary} strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      );
  }
}

interface CosmicProjectCardProps {
  title: string;
  subtitle: string;
  badgeText: string;
  summary: string;
  tech: string[];
  accent: CosmicAccent;
  celestial: CosmicCelestial;
  footer: ReactNode;
  headerRight?: ReactNode;
  onClick?: () => void;
}

/**
 * Shared cosmic space project card used across both Home (Featured Systems) and /projects.
 * Dual light & dark cosmic gradients, nebula glow, twinkling stars, celestial decoration, and 3D hover tilt.
 */
export function CosmicProjectCard({
  title,
  subtitle,
  badgeText,
  summary,
  tech,
  accent,
  celestial,
  footer,
  headerRight,
  onClick,
}: CosmicProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const palette = COSMIC_ACCENTS[accent];

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === 'touch') return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty('--kpi-rx', `${(-ny * 6.5).toFixed(2)}deg`);
    node.style.setProperty('--kpi-ry', `${(nx * 6.5).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty('--kpi-rx', '0deg');
    node.style.setProperty('--kpi-ry', '0deg');
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        ['--kpi-rx' as string]: '0deg',
        ['--kpi-ry' as string]: '0deg',
        ['--kpi-hover-shadow' as string]: palette.hoverGlow,
      }}
      className={`kpi-card-shell group relative h-full rounded-3xl bg-gradient-to-br p-[1.5px] ${palette.borderGrad}`}
    >
      <div
        className={`relative flex h-full flex-col justify-between overflow-hidden rounded-[22.5px] bg-gradient-to-br p-6 ${palette.surface}`}
      >
        <div
          aria-hidden="true"
          style={{ background: palette.nebula }}
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {CARD_STARS.map((st, idx) => (
            <span
              key={idx}
              style={{
                left: st.x,
                top: st.y,
                width: `${st.s}px`,
                height: `${st.s}px`,
                animationDelay: st.delay,
              }}
              className={`absolute rounded-full ${palette.starCls} ${reduced ? '' : 'kpi-twinkle'}`}
            />
          ))}
        </div>

        <div
          aria-hidden="true"
          className="kpi-celestial-wrap pointer-events-none absolute -top-2 -right-2 z-0 opacity-50 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-110 group-hover:rotate-12 group-hover:opacity-85"
        >
          <CelestialBackdrop celestial={celestial} palette={palette} reduced={reduced} />
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-wide ${palette.badgeCls}`}
            >
              {badgeText}
            </span>
            {headerRight ?? (
              <span className="font-mono text-[11px] text-black/55 dark:text-slate-300/80">
                {subtitle}
              </span>
            )}
          </div>

          <h3 className="mt-3 text-xl font-bold tracking-tight text-ink dark:text-white">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-black/70 dark:text-slate-300/90">
            {summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-black/10 bg-white/85 px-2.5 py-0.5 font-mono text-[11px] text-black/75 dark:border-white/15 dark:bg-white/8 dark:text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-6 border-t border-black/10 pt-4 dark:border-white/12">
          {footer}
        </div>
      </div>
    </div>
  );
}
