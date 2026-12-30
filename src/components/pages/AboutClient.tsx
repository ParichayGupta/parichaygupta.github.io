'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { FiArrowRight } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { NextStopCard } from '@/components/NextStopCard';
import { NebulaEmblem, StarEmblem } from '@/components/GalaxyEmblems';

const KEPT_CHAPTERS = PROFILE.aboutChapters.filter(
  (ch) => ch.chapter === '01' || ch.chapter === '04'
);

/**
 * Plain, focused About page:
 * - College in Indore & DSA-streak chapters
 * - One-line job links pointing to Experience for full metrics
 * - "Next: Contact" card at bottom
 */
export function AboutClient() {
  const reduced = useReducedMotion();

  return (
    <div className="bg-notebook-grid">
      <div className="mx-auto max-w-[1100px] space-y-14 px-4 py-14 sm:space-y-24 sm:px-6 sm:py-24">
        <header>
          <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl dark:text-chalk">
            About
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-black/70 dark:text-white/75">
            {PROFILE.headlineSubtitle}. Background chapters from computer engineering in Indore to
            daily problem solving.
          </p>
        </header>

        {/* College & DSA-Streak Chapters */}
        <section aria-label="Background chapters" className="grid gap-6 md:grid-cols-2">
          {KEPT_CHAPTERS.map((ch, idx) => (
            <motion.article
              key={ch.chapter}
              id={`chapter-${ch.chapter}`}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`sticker-shadow flex h-full flex-col justify-between rounded-3xl border bg-white p-6 sm:p-8 dark:bg-obsidian-elevated ${
                idx === 0 ? 'border-coral/35' : 'border-mint/35'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent dark:text-sky">
                    {idx === 0 ? (
                      <NebulaEmblem className="h-5 w-5 shrink-0" />
                    ) : (
                      <StarEmblem className="h-5 w-5 shrink-0" color="#10b981" />
                    )}
                    {ch.eyebrow}
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-2xl tracking-tight text-ink sm:text-3xl dark:text-chalk">
                  {ch.title}
                </h2>

                <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-black/75 sm:text-base dark:text-white/75">
                  {ch.body}
                </p>
              </div>

              <p className="mt-5 font-mono text-xs text-black/50 dark:text-white/55">
                {ch.meta}
              </p>
            </motion.article>
          ))}
        </section>

        {/* One-line links per role pointing to Experience */}
        <section aria-label="Experience links" className="space-y-4">
          <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
            Work history
          </h2>
          <div className="divide-y divide-black/10 overflow-hidden rounded-3xl border border-black/10 bg-white dark:divide-white/10 dark:border-white/12 dark:bg-obsidian-elevated">
            {PROFILE.experience.map((job) => (
              <Link
                key={job.id}
                href={`/experience#exp-${job.id}`}
                className="group flex flex-wrap items-center justify-between gap-3 px-6 py-4 transition-colors hover:bg-black/[0.025] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:bg-white/[0.04]"
              >
                <span className="text-sm font-semibold text-ink sm:text-base dark:text-chalk">
                  {job.role} at {job.company} ({job.period})
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent group-hover:translate-x-0.5 dark:text-sky">
                  <span>Experience</span>
                  <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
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
