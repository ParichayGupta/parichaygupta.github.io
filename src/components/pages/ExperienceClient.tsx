'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { FiGitBranch, FiAward } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { ScrollReveal } from '@/components/ScrollReveal';
import { CosmicBarLoader } from '@/components/SpaceWarpBars';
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
  { id: 'next-stop', label: 'Next Stop' },
];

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
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div id="exp-overview" className="scroll-mt-16">
          <p className="font-mono text-xs uppercase tracking-widest text-mint">
            * git log --stat --graph
          </p>
          <h1 className="mt-2 font-script text-5xl font-bold tracking-tight text-ink sm:text-6xl dark:text-chalk">
            Experience Commit History
          </h1>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-2xl font-mono text-xs leading-relaxed text-black/65 sm:text-sm dark:text-white/65">
              {PROFILE.yearsExperience} years of backend &amp; full-stack engineering rendered as a
              colorful git commit stream—each role is a commit and every shipped outcome is a green
              diff line.
            </p>
            <div className="rounded-2xl border border-sky/30 bg-white/90 px-3.5 py-1.5 dark:bg-obsidian-elevated/90">
              <CosmicBarLoader size="sm" label="Orbital log synchronized" />
            </div>
          </div>
        </div>

        <div ref={timelineRef} className="relative mt-12 pl-8 sm:pl-12">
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

          <div className="space-y-10">
            {PROFILE.experience.map((job, idx) => {
              const c = COMMIT_COLORS[idx % COMMIT_COLORS.length];
              return (
                <ScrollReveal key={job.id} delay={idx * 0.06}>
                  <article
                    id={`exp-${job.id}`}
                    className={`sticker-shadow scroll-mt-16 relative rounded-3xl border bg-white p-5 sm:p-7 dark:bg-obsidian-elevated ${c.border}`}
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
                        commit {job.commitHash}
                      </span>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium ${c.branch}`}>
                        <FiGitBranch className="h-3 w-3" />
                        {job.branch}
                      </span>
                      <span className="ml-auto text-black/55 dark:text-white/55">{job.period}</span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold tracking-tight text-ink sm:text-2xl dark:text-chalk">
                      {job.role} — {job.company}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-black/65 dark:text-white/65">
                      {job.summary}
                    </p>

                    <div className="mt-5 overflow-hidden rounded-2xl border border-mint/30 bg-emerald-500/[0.05] font-mono text-xs dark:border-mint/25 dark:bg-emerald-500/[0.08]">
                      <div className="border-b border-mint/20 px-3.5 py-2 text-[11px] font-semibold text-emerald-800 dark:text-mint">
                        diff --git a/{job.id}.impact b/{job.id}.impact
                      </div>
                      <ul className="divide-y divide-mint/15">
                        {job.highlights.map((item, i) => (
                          <li
                            key={i}
                            className="flex flex-col gap-2 px-3.5 py-2.5 sm:flex-row sm:items-start sm:justify-between"
                          >
                            <div className="flex items-start gap-2.5 text-ink/90 dark:text-chalk/90">
                              <span className="shrink-0 font-bold text-emerald-600 dark:text-mint">
                                +
                              </span>
                              <span className="font-sans text-xs leading-relaxed sm:text-sm">
                                {item.text}
                              </span>
                            </div>
                            <span className="ml-4 shrink-0 self-start rounded-full border border-mint/35 bg-mint/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 sm:ml-2 dark:text-mint">
                              {item.metric}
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
                className="sticker-shadow scroll-mt-16 relative rounded-3xl border border-sunny/40 bg-white p-5 sm:p-7 dark:border-sunny/30 dark:bg-obsidian-elevated"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[34px] flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm sm:-left-[44px] dark:bg-obsidian"
                >
                  <NebulaEmblem className="h-6 w-6" />
                </span>

                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded-full border border-sunny/40 bg-sunny/20 px-2.5 py-0.5 font-semibold text-amber-800 dark:text-sunny">
                    commit {PROFILE.education.commitHash}
                  </span>
                  <span className="rounded-full bg-berry/15 px-2.5 py-0.5 text-berry">
                    origin-nebula · education
                  </span>
                  <span className="ml-auto text-black/55 dark:text-white/55">
                    {PROFILE.education.period}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-bold text-ink dark:text-chalk">
                  {PROFILE.education.degree}
                </h2>
                <p className="mt-1 text-sm text-black/65 dark:text-white/65">
                  {PROFILE.education.institution} · {PROFILE.education.location}
                </p>

                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-sunny/40 bg-gradient-to-r from-sunny/15 to-coral/10 p-4">
                  <FiAward className="mt-0.5 h-4 w-4 shrink-0 text-coral dark:text-sunny" />
                  <div className="text-xs leading-relaxed text-ink/90 sm:text-sm dark:text-chalk/90">
                    <strong>{PROFILE.achievements[0].title}:</strong>{' '}
                    {PROFILE.achievements[0].description}
                  </div>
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
