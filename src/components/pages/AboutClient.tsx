'use client';

import Link from 'next/link';
import { useReducedMotion } from 'motion/react';
import { FiArrowRight } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { NextStopCard } from '@/components/NextStopCard';
import { NebulaEmblem, StarEmblem } from '@/components/GalaxyEmblems';

const COLLEGE_CHAPTER = PROFILE.aboutChapters.find((c) => c.chapter === '01');
const STREAK_CHAPTER = PROFILE.aboutChapters.find((c) => c.chapter === '04');

/**
 * Boxless cosmic About scenes:
 * - College in Indore & 599-day streak floating beside celestial visuals
 * - One-line job links pointing to Experience
 * - No Chapter Index; tiny planet "Next: Contact" at bottom
 */
export function AboutClient() {
  const reduced = Boolean(useReducedMotion());

  return (
    <div className="bg-notebook-grid">
      <div className="mx-auto max-w-[1100px] space-y-14 px-4 py-14 sm:space-y-24 sm:px-6 sm:py-24">
        <header className="space-text-scrim max-w-[60ch] py-2">
          <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl dark:text-chalk">
            About
          </h1>
          <p className="mt-4 text-base leading-relaxed text-black/75 dark:text-white/75">
            {PROFILE.headlineSubtitle}. Background scenes from computer engineering in Indore to
            daily problem solving.
          </p>
        </header>

        {/* Scene 1 · College in Indore */}
        {COLLEGE_CHAPTER && (
          <section
            id="chapter-01"
            aria-label={COLLEGE_CHAPTER.title}
            className="flex flex-col items-center gap-8 md:flex-row md:justify-between"
          >
            <div className="flex shrink-0 items-center justify-center">
              <NebulaEmblem className="h-32 w-32 sm:h-40 sm:w-40" />
            </div>

            <div className="space-text-scrim max-w-[58ch] px-3 py-2 text-center md:text-left">
              <div className="bg-gradient-to-r from-coral via-sunny to-berry bg-clip-text font-serif text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
                2016–2020
              </div>
              <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
                {COLLEGE_CHAPTER.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-black/75 sm:text-base dark:text-white/75">
                {COLLEGE_CHAPTER.body}
              </p>
              <p className="mt-3 font-mono text-xs text-black/55 dark:text-white/55">
                {COLLEGE_CHAPTER.meta}
              </p>
            </div>
          </section>
        )}

        {/* Scene 2 · 599-Day Streak & DSA */}
        {STREAK_CHAPTER && (
          <section
            id="chapter-04"
            aria-label={STREAK_CHAPTER.title}
            className="flex flex-col-reverse items-center gap-8 md:flex-row md:justify-between"
          >
            <div className="space-text-scrim max-w-[58ch] px-3 py-2 text-center md:text-left">
              <div className="bg-gradient-to-r from-mint via-sky to-accent bg-clip-text font-serif text-5xl font-bold tracking-tight text-transparent drop-shadow-[0_0_20px_rgba(16,185,129,0.28)] sm:text-6xl">
                599
              </div>
              <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
                {STREAK_CHAPTER.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-black/75 sm:text-base dark:text-white/75">
                {STREAK_CHAPTER.body}
              </p>
              <p className="mt-3 font-mono text-xs text-black/55 dark:text-white/55">
                {STREAK_CHAPTER.meta}
              </p>
            </div>

            <div className="relative flex h-36 w-36 shrink-0 items-center justify-center sm:h-44 sm:w-44">
              <StarEmblem
                className={`h-24 w-24 sm:h-28 sm:w-28 ${reduced ? '' : 'animate-cosmic-orbit'}`}
                color="#10b981"
              />
            </div>
          </section>
        )}

        {/* Open one-line links per job pointing to Experience (zero enclosing box) */}
        <section aria-label="Experience links" className="space-y-4">
          <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
            Work history
          </h2>
          <div className="divide-y divide-black/10 border-t border-b border-black/10 dark:divide-white/10 dark:border-white/10">
            {PROFILE.experience.map((job) => (
              <Link
                key={job.id}
                href={`/experience#exp-${job.id}`}
                className="group flex flex-wrap items-center justify-between gap-3 py-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="text-sm font-semibold text-ink transition-colors group-hover:text-accent sm:text-base dark:text-chalk dark:group-hover:text-sky">
                  {job.role} at {job.company} ({job.period})
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent group-hover:translate-x-0.5 dark:text-sky">
                  <span>Experience</span>
                  <FiArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <NextStopCard currentRoute="/about" />
    </div>
  );
}
