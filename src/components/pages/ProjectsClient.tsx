'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { FiArrowRight, FiX, FiAlertCircle } from 'react-icons/fi';
import {
  PROFILE,
  type ProjectArchitecture,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/profile';
import { TrajectoryRail } from '@/components/TrajectoryRail';
import { NextStopCard } from '@/components/NextStopCard';

const PROJECTS_SECTIONS = [
  { id: 'projects-overview', label: 'Overview' },
  { id: 'projects-planets', label: 'Planets' },
];

type ProjectFilter = 'All' | ProjectCategory;

const FILTERS: ProjectFilter[] = ['All', 'Full Stack', 'Backend', 'Enterprise'];

const PLANET_THEMES = [
  {
    from: '#ff6b4a',
    via: '#ec4899',
    to: '#5b4bff',
    ring: '#fbbf24',
    accentCls: 'text-coral dark:text-sunny',
  },
  {
    from: '#38bdf8',
    via: '#6366f1',
    to: '#1e1b4b',
    ring: '#34d399',
    accentCls: 'text-sky-700 dark:text-sky',
  },
  {
    from: '#fbbf24',
    via: '#f97316',
    to: '#9d174d',
    ring: '#38bdf8',
    accentCls: 'text-amber-700 dark:text-sunny',
  },
  {
    from: '#10b981',
    via: '#0284c7',
    to: '#312e81',
    ring: '#f472b6',
    accentCls: 'text-emerald-700 dark:text-mint',
  },
] as const;

function ArchitectureFlow({ architecture }: { architecture: ProjectArchitecture | null }) {
  const reduced = useReducedMotion();
  if (!architecture) return null;

  return (
    <div className="mt-8 border-t border-white/15 pt-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <span className="font-semibold uppercase tracking-wider text-sunny">
          Architecture Flow
        </span>
        <span className="text-white/55">{architecture.caption}</span>
      </div>

      <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
        {architecture.nodes.map((node, index) => (
          <div key={node.id} className="flex flex-1 flex-col items-center md:flex-row">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="w-full py-2 text-center"
            >
              <div className="text-sm font-bold text-white">{node.label}</div>
              <div className="mt-0.5 font-mono text-[11px] text-white/60">{node.sub}</div>
            </motion.div>

            {index < architecture.nodes.length - 1 && (
              <div className="relative my-1 flex items-center justify-center md:mx-2 md:my-0">
                <div className="hidden h-[2px] w-7 overflow-hidden rounded-full bg-white/15 md:block">
                  {!reduced && (
                    <motion.div
                      className="h-full w-3 rounded-full bg-gradient-to-r from-coral to-sunny"
                      animate={{ x: [-12, 28] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.2,
                        delay: index * 0.25,
                        ease: 'linear',
                      }}
                    />
                  )}
                </div>
                <FiArrowRight className="h-4 w-4 rotate-90 text-sunny md:hidden" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Boxless Projects page:
 * - Floating project planets in space (zero cards or card grids)
 * - Selecting any planet glides/zooms into its full case study
 */
export function ProjectsClient() {
  const reduced = useReducedMotion();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const openId = searchParams.get('open');
    if (openId) {
      const match = PROFILE.projects.find((p) => p.id === openId);
      if (match) setSelected(match);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    if (filter === 'All') return PROFILE.projects;
    return PROFILE.projects.filter((p) => p.category === filter);
  }, [filter]);

  const closeDetail = () => {
    setSelected(null);
    if (searchParams.has('open')) {
      router.replace('/projects', { scroll: false });
    }
  };

  const selectedTheme = selected
    ? PLANET_THEMES[
        Math.max(0, PROFILE.projects.findIndex((p) => p.id === selected.id)) %
          PLANET_THEMES.length
      ]
    : PLANET_THEMES[0];

  return (
    <div className="bg-notebook-grid">
      <TrajectoryRail sections={PROJECTS_SECTIONS} />
      <div className="mx-auto max-w-[1100px] space-y-14 px-4 py-14 sm:space-y-24 sm:px-6 sm:py-24">
        <section id="projects-overview" className="space-text-scrim py-2">
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl dark:text-chalk">
            Projects
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-black/75 dark:text-white/75">
            Systems and applications built across backend services, frontend interfaces, and
            enterprise tools. Select any planet to zoom into its case study.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    active
                      ? 'bg-gradient-to-r from-berry via-coral to-sunny text-white shadow-sm'
                      : 'text-black/70 hover:text-ink dark:text-white/75 dark:hover:text-chalk'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* Open Planetary Orbit Showcase (no cards, no card grids) */}
        <section id="projects-planets" className="space-y-14 sm:space-y-20">
          {filtered.map((project, idx) => {
            const pTheme = PLANET_THEMES[idx % PLANET_THEMES.length];
            const reversed = idx % 2 === 1;
            return (
              <div
                key={project.id}
                className={`flex flex-col items-center gap-6 sm:flex-row sm:gap-12 ${
                  reversed ? 'sm:flex-row-reverse sm:text-right' : 'sm:text-left'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`Zoom into ${project.title}`}
                  className="group relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-40 sm:w-40"
                >
                  <span
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(circle at 35% 32%, ${pTheme.from}, ${pTheme.via} 56%, ${pTheme.to})`,
                    }}
                    className="h-24 w-24 rounded-full shadow-[0_0_36px_rgba(91,75,255,0.34)] transition-transform duration-300 group-hover:scale-110 sm:h-28 sm:w-28"
                  />
                  <svg viewBox="0 0 150 60" aria-hidden="true" className="pointer-events-none absolute w-36 sm:w-44">
                    <ellipse
                      cx="75"
                      cy="30"
                      rx="66"
                      ry="17"
                      transform="rotate(-14 75 30)"
                      fill="none"
                      stroke={pTheme.ring}
                      strokeWidth="1.8"
                      strokeOpacity="0.72"
                    />
                  </svg>
                </button>

                <div className="space-text-scrim max-w-[56ch] px-3 py-2 text-center sm:text-inherit">
                  <div className={`font-mono text-xs font-semibold uppercase tracking-wider ${pTheme.accentCls}`}>
                    {project.category} · {project.subtitle}
                  </div>
                  <h2 className="mt-1 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="text-left hover:text-accent focus:outline-none focus-visible:underline dark:hover:text-sky"
                    >
                      {project.title}
                    </button>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-black/75 sm:text-base dark:text-white/75">
                    {project.summary}
                  </p>
                  <p className="mt-3 font-mono text-xs text-black/55 dark:text-white/55">
                    {project.tech.join(' · ')}
                  </p>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-sky"
                    >
                      <span>Inspect Problem → Solution → Impact</span>
                      <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <NextStopCard currentRoute="/projects" />
      </div>

      {/* Cosmic Zoom-In Case Study Overlay (outside space-y-* container so inset-0 spans 100vh) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDetail}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#070514]/92 px-4 py-12 backdrop-blur-md sm:px-8 sm:py-16"
          >
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.72 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto max-w-3xl text-white"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(circle at 35% 32%, ${selectedTheme.from}, ${selectedTheme.via} 56%, ${selectedTheme.to})`,
                    }}
                    className="h-14 w-14 shrink-0 rounded-full shadow-[0_0_28px_rgba(56,189,248,0.45)]"
                  />
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sunny">
                      {selected.subtitle}
                    </span>
                    <h2 className="mt-1 font-serif text-3xl text-white sm:text-4xl">
                      {selected.title}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeDetail}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white hover:border-sunny"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-8 space-y-6 border-l-2 border-white/20 pl-5">
                <div>
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-coral">
                    01 · Problem
                  </div>
                  <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-slate-200 sm:text-base">
                    {selected.problem}
                  </p>
                </div>
                <div>
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-sky">
                    02 · Solution
                  </div>
                  <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-slate-200 sm:text-base">
                    {selected.solution}
                  </p>
                </div>
                <div>
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-mint">
                    03 · Impact
                  </div>
                  <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-slate-200 sm:text-base">
                    {selected.impact}
                  </p>
                </div>
              </div>

              <ArchitectureFlow architecture={selected.architecture} />

              {selected.links?.todo && (
                <div className="mt-6 flex items-center gap-2 font-mono text-xs text-amber-200/85">
                  <FiAlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>{selected.links.todo}</span>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
