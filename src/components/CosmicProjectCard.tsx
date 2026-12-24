'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  CARD_STARS,
  COSMIC_ACCENTS,
  CelestialBackdrop,
  type KpiAccent,
  type KpiCelestial,
} from '@/components/KpiCard';

interface CosmicProjectCardProps {
  title: string;
  subtitle: string;
  badgeText: string;
  summary: string;
  tech: string[];
  accent: KpiAccent;
  celestial: KpiCelestial;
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
        {/* Nebula ambient glow */}
        <div
          aria-hidden="true"
          style={{ background: palette.nebula }}
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Twinkling background stars */}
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

        {/* Celestial artwork behind content */}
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
