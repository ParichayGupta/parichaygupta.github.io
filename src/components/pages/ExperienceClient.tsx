'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { FiGitBranch, FiAward } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { ScrollReveal } from '@/components/ScrollReveal';
import { NextStopCard } from '@/components/NextStopCard';
import { TrajectoryRail, type TrajectorySection } from '@/components/TrajectoryRail';
import { SunEmblem, PlanetEmblem, NebulaEmblem } from '@/components/GalaxyEmblems';

interface CommitColorTheme {
  badge: string;
  branch: string;
  border: string;
}

const COMMIT_COLORS: CommitColorTheme[] = [
  {
    badge: 'bg-coral/15 text-coral border-coral/30',
    branch: 'bg-sunny/20 text-amber-800 dark:text-sunny',
    border: 'border-coral/25',
  },
  {
    badge: 'bg-sky/15 text-sky-700 dark:text-sky border-sky/30',
    branch: 'bg-accent/15 text-accent dark:text-accent-bright',
    border: 'border-sky/25',
  },
];

const EXP_TRAJECTORY: readonly TrajectorySection[] = [
  { id: 'exp-overview', label: 'Overview' },
  ...PROFILE.experience.map((job) => ({
    id: `exp-${job.id}`,
    label: job.company.split(' ')[0],
  })),
  { id: 'exp-education', label: 'Education' },
  { id: 'next-stop', label: 'Next' },
];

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
        <header id="exp-overview" className="scroll-mt-16">
          <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl dark:text-chalk">
            Experience
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-black/70 dark:text-white/75">
            {PROFILE.yearsExperience} years of backend and full-stack engineering shown as a git
            commit history.
          </p>
        </header>

        <div ref={timelineRef} className="relative pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-4 sm:left-4"
          >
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
                className="text-black/10 dark:text-white/10"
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

          <div className="space-y-8">
            {PROFILE.experience.map((job, idx) => {
              const c = COMMIT_COLORS[idx % COMMIT_COLORS.length];
              return (
                <ScrollReveal key={job.id} delay={idx * 0.06}>
                  <article
                    id={`exp-${job.id}`}
                    className={`sticker-shadow scroll-mt-16 relative rounded-3xl border bg-white p-6 sm:p-8 dark:bg-obsidian-elevated ${c.border}`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-[34px] flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm sm:-left-[44px] dark:bg-obsidian"
                    >
                      {idx === 0 ? (
                        <SunEmblem className="h-6 w-6" />
                      ) : (
                        <PlanetEmblem className="h-6 w-6" from="#38bdf8" to="#5b4bff" ringColor="#fbbf24" />
                      )}
                    </span>

                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className={`rounded-full border px-2.5 py-0.5 font-semibold ${c.badge}`}>
                        {job.commitHash}
                      </span>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium ${c.branch}`}>
                        <FiGitBranch className="h-3 w-3" />
                        {job.branch}
                      </span>
                      <span className="ml-auto text-black/55 dark:text-white/55">{job.period}</span>
                    </div>

                    <h2 className="mt-3 font-serif text-2xl tracking-tight text-ink sm:text-3xl dark:text-chalk">
                      {job.role} — {job.company}
                    </h2>

                    <div className="mt-5 overflow-hidden rounded-2xl border border-mint/30 bg-emerald-500/[0.05] font-mono text-xs dark:border-mint/25 dark:bg-emerald-500/[0.08]">
                      <div className="border-b border-mint/20 px-4 py-2 text-[11px] font-semibold text-emerald-800 dark:text-mint">
                        diff --git a/{job.id} b/{job.id}
                      </div>
                      <ul className="divide-y divide-mint/15">
                        {job.highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 px-4 py-3 text-ink/90 dark:text-chalk/90">
                            <span className="shrink-0 font-bold text-emerald-600 dark:text-mint">
                              +
                            </span>
                            <span className="max-w-[65ch] font-sans text-sm leading-relaxed">
                              {item.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-black/10 bg-paper px-2.5 py-0.5 font-mono text-[11px] text-black/80 dark:border-white/12 dark:bg-obsidian dark:text-white/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}

            <ScrollReveal delay={0.1}>
              <article
                id="exp-education"
                className="sticker-shadow scroll-mt-16 relative rounded-3xl border border-sunny/40 bg-white p-6 sm:p-8 dark:border-sunny/30 dark:bg-obsidian-elevated"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[34px] flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm sm:-left-[44px] dark:bg-obsidian"
                >
                  <NebulaEmblem className="h-6 w-6" />
                </span>

                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded-full border border-sunny/40 bg-sunny/20 px-2.5 py-0.5 font-semibold text-amber-800 dark:text-sunny">
                    {PROFILE.education.commitHash}
                  </span>
                  <span className="rounded-full bg-berry/15 px-2.5 py-0.5 text-berry">
                    education
                  </span>
                  <span className="ml-auto text-black/55 dark:text-white/55">
                    {PROFILE.education.period}
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-2xl tracking-tight text-ink sm:text-3xl dark:text-chalk">
                  {PROFILE.education.degree}
                </h2>
                <p className="mt-1 max-w-[60ch] text-sm text-black/65 dark:text-white/65">
                  {PROFILE.education.institution} · {PROFILE.education.location}
                </p>

                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-sunny/40 bg-gradient-to-r from-sunny/15 to-coral/10 p-4">
                  <FiAward className="mt-0.5 h-4 w-4 shrink-0 text-coral dark:text-sunny" />
                  <p className="max-w-[60ch] text-sm leading-relaxed text-ink/90 dark:text-chalk/90">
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
