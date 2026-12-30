'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import {
  COSMIC_ACCENTS,
  CelestialBackdrop,
  type CosmicAccent,
  type CosmicCelestial,
} from '@/components/CosmicProjectCard';

interface MissionStop {
  id: string;
  era: string;
  title: string;
  org: string;
  focus: string;
  summary: string;
  tags: string[];
  href: string;
  pageName: string;
  subLabel: string;
  celestial: CosmicCelestial;
  accent: CosmicAccent;
}

const MISSION_STOPS: MissionStop[] = [
  {
    id: 'origin',
    era: '2016 – 2020',
    title: 'Engineering Foundations',
    org: PROFILE.education.institution,
    focus: PROFILE.education.degree,
    summary:
      'Built strong fundamentals in Java, OOPS, Data Structures, and backend systems modeling in Indore.',
    tags: ['Java', 'OOPS', 'Data Structures', 'SQL'],
    href: '/about#chapter-01',
    pageName: 'About',
    subLabel: 'Story Chapters',
    celestial: 'moon',
    accent: 'indigo',
  },
  {
    id: 'cognizant',
    era: '2020 – 2024',
    title: 'High-Throughput Core APIs',
    org: 'Cognizant Technology Solutions',
    focus: 'Event-Driven Microservices & Distributed Caching',
    summary:
      'Engineered Spring Boot microservices, zero-loss Apache Kafka pipelines, and Redis caching serving 100k+ daily active users.',
    tags: ['Spring Boot', 'Apache Kafka', 'Redis', 'JUnit5 & Mockito'],
    href: '/experience',
    pageName: 'Experience',
    subLabel: 'Orbit Log',
    celestial: 'satellite',
    accent: 'cyan',
  },
  {
    id: 'dsa',
    era: '599-Day Streak',
    title: 'Algorithmic Discipline',
    org: 'Scaler · Problem Solving & Architecture',
    focus: '480+ DSA Problems & LLD/HLD Concurrency',
    summary:
      'Sustained a 599-day algorithmic streak paired with thread-safe reservation locking and scalable API design.',
    tags: ['Concurrency', 'LLD / HLD', 'Design Patterns', 'AWS'],
    href: '/skills',
    pageName: 'Skills',
    subLabel: 'Periodic Table',
    celestial: 'comet',
    accent: 'rose',
  },
  {
    id: 'kpmg',
    era: '2024 – Present',
    title: 'Enterprise Systems & Security',
    org: 'KPMG Assurance and Consulting Services LLP',
    focus: 'Full-Stack Financial Reporting & SSO Hardening',
    summary:
      'Leading full-stack financial calculation suites, vault-backed Spring Security migrations, and >90% SSO timeout reduction.',
    tags: ['React + TypeScript', 'Spring Security', 'Vault Migration', 'REST APIs'],
    href: '/projects',
    pageName: 'Projects',
    subLabel: 'Case Studies',
    celestial: 'rocket',
    accent: 'amber',
  },
];

/**
 * Interactive Cosmic Mission Orbit replacing numeric KPI cards:
 * clickable celestial stations along a rainbow orbit trace with an expandable mission flight console.
 */
export function CosmicOrbitTimeline() {
  const [activeId, setActiveId] = useState<string>('kpmg');
  const current = MISSION_STOPS.find((m) => m.id === activeId) ?? MISSION_STOPS[3];
  const palette = COSMIC_ACCENTS[current.accent];

  return (
    <section
      id="mission-orbit"
      aria-label="Cosmic engineering trajectory"
      className="scroll-mt-16 mx-auto max-w-6xl px-4 py-12 sm:px-6"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent dark:text-sky">
            * Mission Trajectory · 6 Years in Orbit
          </p>
          <h2 className="mt-1 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
            Engineering Milestones &amp; Capabilities
          </h2>
        </div>
        <span className="font-mono text-xs text-black/55 dark:text-white/55">
          Select a celestial station to inspect
        </span>
      </div>

      {/* Interactive Orbital Station Selector */}
      <div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {MISSION_STOPS.map((stop, idx) => {
          const isSelected = stop.id === current.id;
          const stPal = COSMIC_ACCENTS[stop.accent];
          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => setActiveId(stop.id)}
              aria-pressed={isSelected}
              className={`group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isSelected
                  ? `border-transparent bg-gradient-to-br p-[1.5px] ${stPal.borderGrad} shadow-md`
                  : 'border-black/10 bg-white/85 hover:-translate-y-0.5 hover:border-accent/40 dark:border-white/12 dark:bg-obsidian-elevated/85'
              }`}
            >
              <div
                className={
                  isSelected
                    ? `w-full rounded-[14.5px] bg-gradient-to-br p-3.5 ${stPal.surface}`
                    : 'w-full'
                }
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                  <span className={isSelected ? `font-semibold ${stPal.numCls}` : 'text-black/55 dark:text-white/55'}>
                    0{idx + 1} · {stop.era}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isSelected ? 'animate-pulse bg-coral dark:bg-sunny' : 'bg-black/20 dark:bg-white/25'
                    }`}
                  />
                </div>
                <div className="mt-1.5 text-sm font-bold text-ink dark:text-chalk">{stop.title}</div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-black/60 dark:text-white/60">
                  {stop.org}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Focused Mission Flight Console */}
      <div className={`mt-5 rounded-3xl bg-gradient-to-br p-[1.5px] shadow-md ${palette.borderGrad}`}>
        <div
          className={`relative overflow-hidden rounded-[22.5px] bg-gradient-to-br p-6 sm:p-7 ${palette.surface}`}
        >
          <div
            aria-hidden="true"
            style={{ background: palette.nebula }}
            className="pointer-events-none absolute inset-0 opacity-75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -right-2 z-0 opacity-65 sm:top-2 sm:right-4"
          >
            <CelestialBackdrop celestial={current.celestial} palette={palette} reduced={false} />
          </div>

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span
                className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${palette.badgeCls}`}
              >
                {current.era} · {current.org}
              </span>
              <h3 className="mt-2.5 font-serif text-2xl tracking-tight text-ink sm:text-3xl dark:text-white">
                {current.focus}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-black/75 sm:text-base dark:text-slate-200/90">
                {current.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-black/10 bg-white/85 px-2.5 py-0.5 font-mono text-[11px] text-black/80 dark:border-white/15 dark:bg-white/10 dark:text-slate-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href={current.href}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-black/15 bg-white/95 px-5 py-2.5 font-mono text-xs font-semibold text-ink shadow-xs transition-transform hover:-translate-y-0.5 hover:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent md:self-center dark:border-white/20 dark:bg-white/10 dark:text-white"
            >
              <span>{current.pageName}</span>
              <span className="text-[10px] opacity-60">· {current.subLabel}</span>
              <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
