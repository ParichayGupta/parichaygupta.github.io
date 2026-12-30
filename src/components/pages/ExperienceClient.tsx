'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { FiGitBranch, FiAward } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { ScrollReveal } from '@/components/ScrollReveal';
import { NextStopCard } from '@/components/NextStopCard';
import { TrajectoryRail, type TrajectorySection } from '@/components/TrajectoryRail';
import { SunEmblem, PlanetEmblem, NebulaEmblem } from '@/components/GalaxyEmblems';

const EXP_TRAJECTORY: readonly TrajectorySection[] = [
  { id: 'exp-overview', label: 'Overview' },
  ...PROFILE.experience.map((job) => ({
    id: `exp-${job.id}`,
    label: job.company.split(' ')[0],
  })),
  { id: 'exp-education', label: 'Education' },
  { id: 'next-stop', label: 'Next' },
];

/**
 * Boxless Experience Flight Path:
 * - Planets floating along a scroll-drawn git timeline
 * - No cards, no role summaries, each metric appears once
 */
export function ExperienceClient() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 80%'],
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <div className="bg-notebook-grid">
      <TrajectoryRail sections={EXP_TRAJECTORY} />
      <div className="mx-auto max-w-[1100px] space-y-14 px-4 py-14 sm:space-y-24 sm:px-6 sm:py-24">
        <header id="exp-overview" className="space-text-scrim scroll-mt-16 max-w-[60ch] py-2">
          <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl dark:text-chalk">
            Experience
          </h1>
          <p className="mt-4 text-base leading-relaxed text-black/75 dark:text-white/75">
            {PROFILE.yearsExperience} years of backend and full-stack engineering along one
            continuous flight path.
          </p>
        </header>

        <div ref={timelineRef} className="relative pl-10 sm:pl-14">
          {/* Continuous scroll-drawn flight path */}
          <div aria-hidden="true" className="absolute top-2 bottom-2 left-3 w-4 sm:left-4">
            <svg className="h-full w-full overflow-visible" preserveAspectRatio="none">
              <defs>
                <linearGradient id="gitRainbow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff6b4a" />
                  <stop offset="50%" stopColor="#5b4bff" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
              <line
                x1="6"
                y1="0"
                x2="6"
                y2="100%"
                stroke="currentColor"
                strokeWidth="2"
                className="text-black/10 dark:text-white/12"
              />
              {reduced ? (
                <line
                  x1="6"
                  y1="0"
                  x2="6"
                  y2="100%"
                  stroke="url(#gitRainbow)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              ) : (
                <motion.line
                  x1="6"
                  y1="0"
                  x2="6"
                  y2="100%"
                  stroke="url(#gitRainbow)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ pathLength }}
                />
              )}
            </svg>
          </div>

          <div className="space-y-14 sm:space-y-24">
            {PROFILE.experience.map((job, idx) => (
              <ScrollReveal key={job.id} delay={idx * 0.06}>
                <article
                  id={`exp-${job.id}`}
                  className="space-text-scrim scroll-mt-16 relative py-2"
                >
                  {/* Floating Planet Marker on Flight Path */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1 -left-[39px] flex h-9 w-9 items-center justify-center sm:-left-[48px]"
                  >
                    {idx === 0 ? (
                      <SunEmblem className="h-8 w-8" />
                    ) : (
                      <PlanetEmblem
                        className="h-8 w-8"
                        from="#38bdf8"
                        to="#5b4bff"
                        ringColor="#fbbf24"
                      />
                    )}
                  </span>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="font-semibold text-coral dark:text-sunny">
                      {job.commitHash}
                    </span>
                    <span className="inline-flex items-center gap-1 text-accent dark:text-sky">
                      <FiGitBranch className="h-3 w-3" aria-hidden="true" />
                      {job.branch}
                    </span>
                    <span className="ml-auto text-black/60 dark:text-white/60">{job.period}</span>
                  </div>

                  <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
                    {job.role} — {job.company}
                  </h2>

                  {/* Floating open green diff lines (no boxed card container) */}
                  <ul className="mt-6 space-y-3 border-l-2 border-emerald-500/45 pl-4 dark:border-mint/40">
                    {job.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90 sm:text-base dark:text-chalk/90"
                      >
                        <span className="shrink-0 font-mono font-bold text-emerald-600 dark:text-mint">
                          +
                        </span>
                        <span className="max-w-[65ch]">{item.text}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 font-mono text-xs text-black/55 dark:text-white/55">
                    {job.skills.join(' · ')}
                  </p>
                </article>
              </ScrollReveal>
            ))}

            <ScrollReveal delay={0.1}>
              <article id="exp-education" className="space-text-scrim scroll-mt-16 relative py-2">
                <span
                  aria-hidden="true"
                  className="absolute top-1 -left-[39px] flex h-9 w-9 items-center justify-center sm:-left-[48px]"
                >
                  <NebulaEmblem className="h-8 w-8" />
                </span>

                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="font-semibold text-amber-700 dark:text-sunny">
                    {PROFILE.education.commitHash}
                  </span>
                  <span className="text-berry">education</span>
                  <span className="ml-auto text-black/60 dark:text-white/60">
                    {PROFILE.education.period}
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
                  {PROFILE.education.degree}
                </h2>
                <p className="mt-1 max-w-[60ch] text-base text-black/70 dark:text-white/70">
                  {PROFILE.education.institution} · {PROFILE.education.location}
                </p>

                <div className="mt-4 flex items-start gap-2.5 border-l-2 border-sunny/60 pl-4">
                  <FiAward className="mt-1 h-4 w-4 shrink-0 text-coral dark:text-sunny" aria-hidden="true" />
                  <p className="max-w-[60ch] text-sm leading-relaxed text-ink/90 sm:text-base dark:text-chalk/90">
                    <strong>{PROFILE.achievements[0].title}:</strong>{' '}
                    {PROFILE.achievements[0].description}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <NextStopCard currentRoute="/experience" />
    </div>
  );
}
