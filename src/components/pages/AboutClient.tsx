'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { FiArrowRight, FiBookOpen } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { CosmicBarLoader } from '@/components/SpaceWarpBars';
import { NebulaEmblem, PlanetEmblem, SunEmblem, StarEmblem } from '@/components/GalaxyEmblems';

interface ChapterColor {
  border: string;
  tag: string;
  active: string;
}

const CHAPTER_COLORS: ChapterColor[] = [
  { border: 'border-coral/35', tag: 'bg-coral/15 text-coral', active: 'from-coral to-sunny' },
  { border: 'border-sky/35', tag: 'bg-sky/15 text-sky-700 dark:text-sky', active: 'from-sky to-accent' },
  { border: 'border-sunny/45', tag: 'bg-sunny/20 text-amber-800 dark:text-sunny', active: 'from-sunny to-coral' },
  { border: 'border-mint/35', tag: 'bg-mint/15 text-emerald-700 dark:text-mint', active: 'from-mint to-sky' },
];

function renderChapterEmblem(idx: number) {
  switch (idx) {
    case 0:
      return <NebulaEmblem className="h-6 w-6 shrink-0" />;
    case 1:
      return <PlanetEmblem className="h-6 w-6 shrink-0" from="#38bdf8" to="#5b4bff" ringColor="#fbbf24" />;
    case 2:
      return <SunEmblem className="h-6 w-6 shrink-0" />;
    default:
      return <StarEmblem className="h-5 w-5 shrink-0" color="#10b981" />;
  }
}

export function AboutClient() {
  const reduced = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState<string>(PROFILE.aboutChapters[0].chapter);

  useEffect(() => {
    const sections = document.querySelectorAll('[data-chapter]');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const chapter = entry.target.getAttribute('data-chapter');
            if (chapter) setActiveChapter(chapter);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-notebook-grid">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent dark:text-sky">
            * Scroll-Story Biography
          </p>
          <h1 className="mt-2 font-script text-5xl font-bold tracking-tight text-ink sm:text-6xl dark:text-chalk">
            {PROFILE.name} — Story Chapters
          </h1>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-2xl font-mono text-xs leading-relaxed text-black/65 sm:text-sm dark:text-white/65">
              {PROFILE.headlineSubtitle}. Every chapter below traces my verified engineering path from
              BTech in Indore to production Java, Kafka, React, and AWS systems.
            </p>
            <div className="rounded-2xl border border-accent/25 bg-white/90 px-3.5 py-1.5 dark:bg-obsidian-elevated/90">
              <CosmicBarLoader size="sm" label={`Tracking chapter ${activeChapter}`} />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <div className="sticker-shadow rounded-3xl border border-black/10 bg-white p-5 dark:border-white/12 dark:bg-obsidian-elevated">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold text-black/60 dark:text-white/60">
                <FiBookOpen className="h-3.5 w-3.5 text-coral" />
                <span>Chapter Index</span>
              </div>
              <nav aria-label="Story chapters" className="space-y-1.5">
                {PROFILE.aboutChapters.map((ch, idx) => {
                  const isActive = activeChapter === ch.chapter;
                  const c = CHAPTER_COLORS[idx % CHAPTER_COLORS.length];
                  return (
                    <a
                      key={ch.chapter}
                      href={`#chapter-${ch.chapter}`}
                      className={`flex items-center gap-3 rounded-2xl px-3 py-2 text-xs transition-all ${
                        isActive
                          ? `bg-gradient-to-r ${c.active} font-semibold text-white shadow-xs`
                          : 'text-black/70 hover:bg-black/5 dark:text-white/70 dark:hover:bg-white/5'
                      }`}
                    >
                      <span className="font-mono">{ch.chapter}</span>
                      <span className="truncate">{ch.title}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          <div className="min-w-0 space-y-8 lg:col-span-8">
            {PROFILE.aboutChapters.map((ch, idx) => {
              const c = CHAPTER_COLORS[idx % CHAPTER_COLORS.length];
              return (
                <motion.section
                  key={ch.chapter}
                  id={`chapter-${ch.chapter}`}
                  data-chapter={ch.chapter}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className={`sticker-shadow scroll-mt-24 rounded-3xl border bg-white p-6 sm:p-8 dark:bg-obsidian-elevated ${c.border}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {renderChapterEmblem(idx)}
                      <span className={`rounded-full px-3 py-0.5 font-mono text-xs font-semibold ${c.tag}`}>
                        Chapter {ch.chapter} · {ch.eyebrow}
                      </span>
                    </div>
                    <span className="rounded-full border border-black/10 px-2.5 py-0.5 font-mono text-[11px] text-black/60 dark:border-white/10 dark:text-white/60">
                      {ch.meta}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink dark:text-chalk">
                    {ch.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-black/75 sm:text-base dark:text-white/75">
                    {ch.body}
                  </p>
                </motion.section>
              );
            })}

            <div className="sticker-shadow flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-coral/35 bg-gradient-to-r from-coral/12 via-sunny/12 to-sky/12 p-6">
              <div>
                <h3 className="text-base font-bold text-ink dark:text-chalk">
                  Want to collaborate or discuss a backend / full-stack role?
                </h3>
                <p className="mt-1 font-mono text-xs text-black/65 sm:text-sm dark:text-white/65">
                  Reach out directly or inspect my commit history and projects.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral via-berry to-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
              >
                Contact Me
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
