'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { FiArrowRight, FiX, FiLayers, FiAlertCircle } from 'react-icons/fi';
import {
  PROFILE,
  type ProjectArchitecture,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/profile';
import { CosmicBarLoader } from '@/components/SpaceWarpBars';
import {
  CosmicProjectCard,
  type CosmicAccent,
  type CosmicCelestial,
} from '@/components/CosmicProjectCard';
import { NextStopCard } from '@/components/NextStopCard';
import { TrajectoryRail, type TrajectorySection } from '@/components/TrajectoryRail';

const PROJECTS_TRAJECTORY: readonly TrajectorySection[] = [
  { id: 'projects-overview', label: 'Overview' },
  { id: 'projects-grid', label: 'Projects' },
  { id: 'next-stop', label: 'Next Stop' },
];

type ProjectFilter = 'All' | ProjectCategory;

const FILTERS: ProjectFilter[] = ['All', 'Full Stack', 'Backend', 'Enterprise'];

const PROJECT_STYLES: ReadonlyArray<{ accent: CosmicAccent; celestial: CosmicCelestial }> = [
  { accent: 'coral', celestial: 'planet' },
  { accent: 'cyan', celestial: 'comet' },
  { accent: 'amber', celestial: 'galaxy' },
  { accent: 'emerald', celestial: 'satellite' },
];

function ArchitectureFlow({ architecture }: { architecture: ProjectArchitecture | null }) {
  const reduced = useReducedMotion();
  if (!architecture) return null;

  return (
    <div className="mt-6 rounded-2xl border border-black/10 bg-paper p-4 sm:p-5 dark:border-white/10 dark:bg-obsidian">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-coral dark:text-sunny">
          Animated Architecture Flow
        </span>
        <span className="font-mono text-[11px] text-black/50 dark:text-white/50">
          {architecture.caption}
        </span>
      </div>

      <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
        {architecture.nodes.map((node, index) => (
          <div key={node.id} className="flex flex-1 flex-col items-center md:flex-row">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="w-full rounded-xl border border-black/12 bg-white p-3 text-center shadow-xs dark:border-white/12 dark:bg-obsidian-elevated"
            >
              <div className="text-xs font-bold text-ink dark:text-chalk">{node.label}</div>
              <div className="mt-0.5 font-mono text-[11px] text-black/55 dark:text-white/55">
                {node.sub}
              </div>
            </motion.div>

            {index < architecture.nodes.length - 1 && (
              <div className="relative my-1 flex items-center justify-center md:mx-2 md:my-0">
                <div className="hidden h-[3px] w-7 overflow-hidden rounded-full bg-black/12 md:block dark:bg-white/12">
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
                <FiArrowRight className="h-4 w-4 rotate-90 text-coral md:hidden dark:text-sunny" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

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

  return (
    <div className="bg-notebook-grid">
      <TrajectoryRail sections={PROJECTS_TRAJECTORY} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div id="projects-overview" className="scroll-mt-16">
          <p className="font-mono text-xs uppercase tracking-widest text-berry dark:text-sky">
            * Case Studies &amp; System Architectures
          </p>
          <h1 className="mt-2 font-script text-5xl font-bold tracking-tight text-ink sm:text-6xl dark:text-chalk">
            Projects &amp; System Architectures
          </h1>
          <p className="mt-3 max-w-2xl font-mono text-xs leading-relaxed text-black/65 sm:text-sm dark:text-white/65">
            Filterable projects and enterprise systems documented strictly from the resume. Select
            any card to expand its Problem → Solution → Impact breakdown and architecture flow.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active
                    ? 'border-transparent bg-gradient-to-r from-berry via-coral to-sunny text-white shadow-sm'
                    : 'border-black/12 bg-white text-black/70 hover:border-berry/50 dark:border-white/12 dark:bg-obsidian-elevated dark:text-white/75'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div id="projects-grid" className="scroll-mt-16 mt-8 grid items-stretch gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => {
            const st = PROJECT_STYLES[idx % PROJECT_STYLES.length];
            return (
              <CosmicProjectCard
                key={project.id}
                title={project.title}
                subtitle={project.subtitle}
                badgeText={project.category}
                summary={project.summary}
                tech={project.tech}
                accent={st.accent}
                celestial={st.celestial}
                footer={
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-sky"
                  >
                    <FiLayers className="h-3.5 w-3.5" />
                    Inspect Problem → Solution → Impact
                  </button>
                }
              />
            );
          })}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={reduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0 }}
              onClick={closeDetail}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
            >
              <motion.div
                initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-black/15 bg-white p-6 shadow-2xl sm:p-8 dark:border-white/15 dark:bg-obsidian-elevated"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-coral dark:text-sunny">
                      {selected.subtitle}
                    </span>
                    <h2 className="mt-1 font-serif text-3xl text-ink dark:text-chalk">
                      {selected.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={closeDetail}
                    aria-label="Close project details"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/12 text-ink hover:border-coral dark:border-white/12 dark:text-chalk"
                  >
                    <FiX className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-2xl border border-sky/25 bg-sky/8 px-3.5 py-2">
                  <CosmicBarLoader size="sm" label="Architecture telemetry active" />
                  <span className="font-mono text-[10px] text-sky-700 dark:text-sky">
                    {selected.tech.length} stack nodes
                  </span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-coral/30 bg-coral/8 p-4">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-coral">
                      01 · Problem
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-black/80 sm:text-sm dark:text-white/80">
                      {selected.problem}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-sky/35 bg-sky/10 p-4">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky">
                      02 · Solution
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-black/80 sm:text-sm dark:text-white/80">
                      {selected.solution}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-mint/35 bg-mint/10 p-4">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-mint">
                      03 · Impact
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-black/80 sm:text-sm dark:text-white/80">
                      {selected.impact}
                    </p>
                  </div>
                </div>

                <ArchitectureFlow architecture={selected.architecture} />

                {selected.links?.todo && (
                  <div className="mt-5 flex items-center gap-2 rounded-2xl border border-dashed border-sunny/60 bg-sunny/10 px-3.5 py-2.5 font-mono text-xs text-black/75 dark:text-white/80">
                    <FiAlertCircle className="h-4 w-4 shrink-0 text-amber-500" />
                    <span>{selected.links.todo}</span>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <NextStopCard currentRoute="/projects" />
    </div>
  );
}
