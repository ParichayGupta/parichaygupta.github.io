'use client';

import { useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { FiArrowRight, FiCompass } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import {
  COSMIC_ACCENTS,
  CelestialBackdrop,
  type CosmicAccent,
  type CosmicCelestial,
} from '@/components/CosmicProjectCard';

const CHAPTER_THEMES: ReadonlyArray<{ accent: CosmicAccent; celestial: CosmicCelestial }> = [
  { accent: 'indigo', celestial: 'moon' },
  { accent: 'cyan', celestial: 'satellite' },
  { accent: 'amber', celestial: 'rocket' },
  { accent: 'rose', celestial: 'comet' },
];

/**
 * Scroll-driven storytelling log on Home presenting PROFILE.aboutChapters
 * alongside an animated vertical orbital light-beam and sticky story compass.
 */
export function HomeStorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 78%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const scaleY = useTransform(smoothProgress, [0, 1], [0.06, 1]);
  const starTop = useTransform(smoothProgress, [0, 1], ['2%', '96%']);
  const compassRotate = useTransform(smoothProgress, [0, 1], [0, 140]);

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering story chapters"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Sticky Left Narrative Companion */}
        <div className="lg:sticky lg:top-16 lg:col-span-5">
          <div className="rounded-3xl bg-gradient-to-br from-coral/40 via-accent/35 to-sky/40 p-[1.5px] shadow-md">
            <div className="relative overflow-hidden rounded-[22.5px] bg-gradient-to-br from-white/95 via-rose-50/70 to-indigo-50/85 p-6 sm:p-7 dark:from-[#100d24]/95 dark:via-[#151232]/95 dark:to-[#0c1428]/95">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.22),transparent_70%)] dark:bg-[radial-gradient(circle,rgba(56,189,248,0.22),transparent_70%)]"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent dark:border-sky/30 dark:bg-sky/10 dark:text-sky">
                    <FiCompass className="h-3.5 w-3.5" />
                    Flight Log · {PROFILE.yearsExperience} Years
                  </span>

                  <motion.div
                    aria-hidden="true"
                    style={reduced ? undefined : { rotate: compassRotate }}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-sunny/45 bg-sunny/15 text-amber-600 dark:border-sunny/35 dark:text-sunny"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                      <path
                        d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
                        fill="currentColor"
                      />
                    </svg>
                  </motion.div>
                </div>

                <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl dark:text-chalk">
                  From Indore Classrooms to{' '}
                  <span className="font-script text-[1.12em] font-bold text-coral dark:text-sunny">
                    Enterprise Orbit
                  </span>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-black/75 sm:text-base dark:text-slate-200/85">
                  {PROFILE.summary}
                </p>

                {/* Scroll Progress Meter inside Sticky Companion */}
                <div className="mt-6">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-black/55 dark:text-white/55">
                    <span>Mission Progression</span>
                    <span>Chapters 01 → 04</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                    <motion.div
                      style={reduced ? { scaleX: 1 } : { scaleX: smoothProgress }}
                      className="h-full origin-left rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 via-amber-400 to-rose-500"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent via-berry to-coral px-4 py-2 font-mono text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>About</span>
                    <span className="text-[10px] opacity-80">· Story Chapters</span>
                    <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/experience"
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/12 bg-white/90 px-4 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-sky focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-white/15 dark:bg-white/10 dark:text-white"
                  >
                    <span>Experience</span>
                    <span className="text-[10px] opacity-60">· Orbit Log</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Scroll-Lit Story Spine + Chapters */}
        <div className="relative pl-7 sm:pl-10 lg:col-span-7">
          {/* Background Static Track */}
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-2.5 w-[3px] rounded-full bg-black/10 sm:left-3.5 dark:bg-white/10"
          />

          {/* Scroll-Animated Plasma Beam */}
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { scaleY }}
            className="absolute top-4 bottom-4 left-2.5 w-[3px] origin-top rounded-full bg-gradient-to-b from-indigo-500 via-cyan-400 via-amber-400 to-rose-500 shadow-[0_0_12px_rgba(56,189,248,0.55)] sm:left-3.5"
          />

          {/* Travelling Spacecraft/Star Beacon Along Story Spine */}
          {!reduced && (
            <motion.div
              aria-hidden="true"
              style={{ top: starTop }}
              className="pointer-events-none absolute left-[3px] z-20 -translate-y-1/2 sm:left-[7px]"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-[0_0_14px_3px_rgba(251,191,36,0.9)] ring-2 ring-coral dark:ring-sunny">
                <span className="h-1.5 w-1.5 rounded-full bg-coral dark:bg-accent" />
              </span>
            </motion.div>
          )}

          <div className="space-y-6">
            {PROFILE.aboutChapters.map((chapter, idx) => {
              const theme = CHAPTER_THEMES[idx % CHAPTER_THEMES.length];
              const pal = COSMIC_ACCENTS[theme.accent];

              return (
                <motion.article
                  key={chapter.chapter}
                  initial={reduced ? undefined : { opacity: 0, y: 20 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.38, delay: Math.min(idx * 0.05, 0.15), ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Orbital Node Dot on Spine */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br ${pal.borderGrad} shadow-sm sm:-left-[33px] dark:border-[#090714]`}
                  />

                  <div className={`rounded-3xl bg-gradient-to-br p-[1.5px] shadow-sm transition-shadow hover:shadow-md ${pal.borderGrad}`}>
                    <div
                      className={`relative overflow-hidden rounded-[22.5px] bg-gradient-to-br p-5 sm:p-6 ${pal.surface}`}
                    >
                      <div
                        aria-hidden="true"
                        style={{ background: pal.nebula }}
                        className="pointer-events-none absolute inset-0 opacity-75"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-2 -right-2 z-0 opacity-45"
                      >
                        <CelestialBackdrop celestial={theme.celestial} palette={pal} reduced={Boolean(reduced)} />
                      </div>

                      <div className="relative z-10">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`font-mono text-[11px] font-bold uppercase tracking-widest ${pal.numCls}`}>
                            Chapter {chapter.chapter} · {chapter.eyebrow}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium ${pal.badgeCls}`}
                          >
                            {chapter.meta}
                          </span>
                        </div>

                        <h3 className="mt-2 font-serif text-2xl tracking-tight text-ink sm:text-[26px] dark:text-white">
                          {chapter.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-black/75 dark:text-slate-200/90">
                          {chapter.body}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
