'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export interface TrajectorySection {
  id: string;
  label: string;
}

interface TrajectoryRailProps {
  sections: readonly TrajectorySection[];
}

/**
 * Right-side starlight Trajectory Rail for long desktop pages:
 * - Thin orbital track with one clickable star per section
 * - Hover/focus shows section label
 * - Smooth glowing marker follows scroll progress (hidden on short viewports & < md mobile)
 */
export function TrajectoryRail({ sections }: TrajectoryRailProps) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const markerTop = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');
  const [isLongPage, setIsLongPage] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkHeight = () => {
      const scrollable = document.documentElement.scrollHeight > window.innerHeight * 1.15;
      setIsLongPage(scrollable);
    };
    checkHeight();

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(checkHeight);
      ro.observe(document.documentElement);
    } else {
      window.addEventListener('resize', checkHeight);
    }

    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    let io: IntersectionObserver | undefined;
    if (targets.length > 0 && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.target.id) {
              setActiveId(entry.target.id);
            }
          }
        },
        { rootMargin: '-30% 0px -50% 0px', threshold: 0.05 }
      );
      targets.forEach((el) => io?.observe(el));
    }

    return () => {
      ro?.disconnect();
      io?.disconnect();
      window.removeEventListener('resize', checkHeight);
    };
  }, [sections]);

  if (!isLongPage || sections.length < 2) return null;

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: reduced ? 'instant' : 'smooth',
      block: 'start',
    });
    setActiveId(id);
  };

  return (
    <aside
      aria-label="Page section trajectory rail"
      className="fixed top-1/2 right-3.5 z-30 hidden -translate-y-1/2 md:flex"
    >
      <div className="relative flex flex-col items-center justify-between py-1" style={{ height: `${Math.max(150, sections.length * 36)}px` }}>
        {/* Vertical starlight track */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 bottom-2 left-1/2 w-[1.5px] -translate-x-1/2 rounded-full bg-black/12 dark:bg-white/15"
        />

        {/* Scroll-synced glowing marker */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 bottom-2 left-1/2 -translate-x-1/2"
        >
          <motion.span
            style={reduced ? { top: '0%' } : { top: markerTop }}
            className="absolute left-1/2 block h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-coral via-sunny to-sky shadow-[0_0_10px_rgba(56,189,248,0.85)] ring-2 ring-white dark:ring-[#090714]"
          />
        </div>

        {/* One clickable star per section */}
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => jumpTo(section.id)}
              aria-label={`Jump to ${section.label}`}
              aria-current={isActive ? 'location' : undefined}
              className="group relative z-10 flex h-5 w-5 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className={`h-3 w-3 transition-transform duration-150 ${
                  isActive
                    ? 'scale-125 text-coral dark:text-sunny'
                    : 'scale-90 text-black/40 group-hover:scale-125 group-hover:text-accent dark:text-white/45 dark:group-hover:text-sky'
                }`}
                fill="currentColor"
              >
                <path d="M8 1L9.6 6.4L15 8L9.6 9.6L8 15L6.4 9.6L1 8L6.4 6.4L8 1Z" />
              </svg>

              {/* Section label shown on hover or keyboard focus */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-[calc(100%+10px)] -translate-y-1/2 translate-x-1 rounded-full border border-black/10 bg-white/95 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold whitespace-nowrap text-ink opacity-0 shadow-xs transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 dark:border-white/15 dark:bg-[#13102b]/95 dark:text-chalk"
              >
                {section.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
