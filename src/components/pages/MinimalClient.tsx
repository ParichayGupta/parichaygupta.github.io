'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { PROFILE, type SkillCategoryId } from '@/data/profile';
import { MinimalContactForm } from '@/components/minimal/MinimalContactForm';
import { useMinimalWeather } from '@/components/MinimalShell';
import {
  PixelNowIcon,
  PixelBriefcase,
  PixelTrophy,
  PixelTape,
  PixelMoonIcon,
  PixelSunIcon,
} from '@/components/minimal/MinimalSprites';

const HERO_PILLS = [
  { text: 'Java 8/11/17', rotate: '-rotate-1' },
  { text: 'Spring Boot', rotate: 'rotate-1' },
  { text: 'Microservices', rotate: '-rotate-[1.5deg]' },
  { text: 'Apache Kafka', rotate: 'rotate-[1.2deg]' },
  { text: 'Redis & NoSQL', rotate: 'rotate-[0.8deg]' },
  { text: 'AWS & Docker', rotate: '-rotate-1' },
  { text: '480+ DSA Solved', rotate: 'rotate-[0.7deg]' },
] as const;

/**
 * Blueprint Home (/minimal) modeled after the Kathyaini portfolio aesthetic:
 * graph-paper grid, mixed display + italic serif typography, tilted hard-shadow pills,
 * taped ruled-paper cards, monospace section markers, and compact contact form.
 */
export function MinimalClient() {
  const [copied, setCopied] = useState(false);
  const weather = useMinimalWeather();

  const groupedSkills = useMemo(() => {
    const groups = new Map<Exclude<SkillCategoryId, 'all'>, string[]>();
    for (const cat of PROFILE.skillCategories) {
      if (cat.id !== 'all') groups.set(cat.id, []);
    }
    for (const skill of PROFILE.skills) {
      const cat = skill.category || 'architecture';
      const bucket = groups.get(cat) ?? [];
      bucket.push(skill.name);
      groups.set(cat, bucket);
    }
    return PROFILE.skillCategories
      .filter((c): c is { id: Exclude<SkillCategoryId, 'all'>; label: string } => c.id !== 'all')
      .map((c) => ({
        id: c.id,
        label: c.label,
        items: groups.get(c.id) || [],
      }))
      .filter((g) => g.items.length > 0);
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(PROFILE.links.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <article className="pb-6">
      {/* HERO */}
      <section className="pt-16 sm:pt-24">
        <p className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.02em] text-[var(--q-muted)]">
          {weather.isDay ? (
            <PixelSunIcon className="h-4 w-4 shrink-0" />
          ) : (
            <PixelMoonIcon className="h-4 w-4 shrink-0" />
          )}
          <span>
            <strong className="font-medium text-[var(--q-blue)]">{weather.greeting}</strong>{' '}
            from {PROFILE.location}
            {weather.tempC !== null ? ` · ${weather.label} · ${weather.tempC}°C` : ''}
          </span>
        </p>

        <h1 className="font-display text-[clamp(2.15rem,5.2vw,3.35rem)] font-medium leading-[1.07] tracking-[-0.04em] text-[var(--q-ink)]">
          I’m Parichay Gupta. A{' '}
          <span className="font-serif text-[1.12em] italic font-normal">
            Full Stack Engineer
          </span>{' '}
          who builds{' '}
          <span className="font-serif text-[1.12em] italic font-normal">
            resilient microservices
          </span>
          , scales{' '}
          <span className="font-serif text-[1.12em] italic font-normal">
            event-driven systems
          </span>
          , and ships in{' '}
          <span className="minimal-dashed-underline font-serif text-[1.12em] italic font-normal">
            Java &amp; React
          </span>
          .
        </h1>

        {/* Experience Ruler Marker */}
        <div className="mt-7 space-y-4">
          <div className="text-[17px] leading-relaxed text-[var(--q-muted)]">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span>
                At <strong className="font-medium text-[var(--q-ink)]">KPMG</strong> &amp;{' '}
                ex-<strong className="font-medium text-[var(--q-ink)]">Cognizant</strong>,{' '}
                <span className="inline-flex flex-col align-top text-[var(--q-ink)]">
                  <span>{PROFILE.yearsExperience} years in production</span>
                  <span
                    aria-hidden="true"
                    className="mt-1 flex items-center justify-between border-t border-[var(--q-terra)] pt-0.5 font-mono text-[9.5px] tracking-wider text-[var(--q-terra)]"
                  >
                    <span>|</span>
                    <span>2020 — PRESENT</span>
                    <span>|</span>
                  </span>
                </span>
                .
              </span>
            </p>
          </div>

          <p className="max-w-[600px] text-[16.5px] leading-[1.65] text-[var(--q-muted)]">
            {PROFILE.summary}
          </p>
        </div>

        {/* Tilted Hard-Shadow Pixel-Tag Pills */}
        <ul
          aria-label="Core engineering strengths"
          className="mt-7 flex flex-wrap gap-2.5 sm:gap-3"
        >
          {HERO_PILLS.map((pill) => (
            <li
              key={pill.text}
              className={`minimal-tag-pill ${pill.rotate} px-3 py-1 font-mono text-xs font-medium`}
            >
              {pill.text}
            </li>
          ))}
        </ul>
      </section>

      {/* 01 · NOW */}
      <section id="now" className="mt-20 sm:mt-24">
        <div className="mb-6 flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--q-muted)]">
          <PixelNowIcon className="h-4 w-4 shrink-0" />
          <span>
            <b className="font-medium text-[var(--q-blue)]">01</b> · Now &amp; Focus
          </span>
        </div>

        <div className="grid gap-6 border-y border-[var(--q-line)] py-6 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--q-blue)]">
              Currently
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--q-ink)]">
              Consultant at KPMG leading full-stack financial reporting systems, SSO session
              reliability, and security vault hardening.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--q-terra)]">
              Previously
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--q-ink)]">
              Software Engineer at Cognizant building Spring Boot microservices, zero-loss Kafka
              pipelines, and Redis caching for 100k+ daily users.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--q-muted)]">
              Exploring
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--q-ink)]">
              High-throughput distributed systems, AI/LLM developer workflows, and 480+ algorithmic
              problems (599-day Scaler streak).
            </p>
          </div>
        </div>
      </section>

      {/* 02 · SELECTED WORK & EXPERIENCE */}
      <section id="work" className="mt-20 sm:mt-24">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--q-muted)]">
            <PixelBriefcase className="h-4 w-4 shrink-0" />
            <span>
              <b className="font-medium text-[var(--q-blue)]">02</b> · Experience &amp; Projects
            </span>
          </div>
          <div className="flex gap-4 font-mono text-xs">
            <Link href="/minimal/experience" className="minimal-link-step">
              Full timeline →
            </Link>
            <Link href="/minimal/projects" className="minimal-link-step">
              All projects →
            </Link>
          </div>
        </div>

        {/* Experience rows */}
        <div className="mb-10 space-y-5">
          {PROFILE.experience.map((job) => (
            <div
              key={job.id}
              className="minimal-paper-card px-5 pt-6 pb-5 sm:px-6"
            >
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h2 className="font-display text-lg font-medium text-[var(--q-ink)]">
                  {job.role} — <span className="font-serif italic">{job.company}</span>
                </h2>
                <span className="font-mono text-xs text-[var(--q-terra)]">{job.period}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--q-muted)]">{job.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-[var(--q-ink)]">
                {job.highlights.slice(0, 3).map((hl) => (
                  <span
                    key={hl.metric}
                    className="border border-[var(--q-line)] bg-[var(--q-bg)] px-2 py-0.5"
                  >
                    {hl.metric}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Taped project index cards (dw-card style) */}
        <div className="grid gap-6 sm:grid-cols-2">
          {PROFILE.projects.map((proj, idx) => {
            const href = proj.links.demo || proj.links.github || `/minimal/projects?open=${proj.id}`;
            const isExternal = Boolean(proj.links.demo || proj.links.github);
            return (
              <div
                key={proj.id}
                className="minimal-paper-card flex flex-col justify-between px-5 pt-7 pb-5"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2"
                >
                  <PixelTape />
                </span>

                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--q-muted)]">
                    0{idx + 1} · {proj.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-medium text-[var(--q-ink)]">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--q-muted)]">
                    {proj.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-dashed border-[var(--q-line)] pt-3 font-mono text-xs">
                  <span className="text-[var(--q-muted)]">
                    {proj.tech.slice(0, 2).join(' · ')}
                  </span>
                  {isExternal ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="minimal-link-step font-medium text-[var(--q-blue)]"
                    >
                      Open project ↗
                    </a>
                  ) : (
                    <Link
                      href={href}
                      className="minimal-link-step font-medium text-[var(--q-blue)]"
                    >
                      View case study →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 03 · SKILLS & BACKGROUND */}
      <section id="skills" className="mt-20 sm:mt-24">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--q-muted)]">
            <PixelTrophy className="h-4 w-4 shrink-0" />
            <span>
              <b className="font-medium text-[var(--q-blue)]">03</b> · Technical Stack
            </span>
          </div>
          <Link href="/minimal/skills" className="minimal-link-step font-mono text-xs">
            Inspect skills grid →
          </Link>
        </div>

        <dl className="minimal-paper-card space-y-3.5 px-5 py-6 text-sm leading-relaxed sm:px-6">
          {groupedSkills.map((group) => (
            <div key={group.id}>
              <dt className="inline font-mono text-xs font-medium uppercase tracking-wider text-[var(--q-terra)]">
                {group.label}:{' '}
              </dt>
              <dd className="inline text-[var(--q-ink)]">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* BACKGROUND */}
      <section id="background" className="mt-20 sm:mt-24">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--q-muted)]">
            <b className="font-medium text-[var(--q-blue)]">04</b> · Recognition &amp; Background
          </div>
          <Link href="/minimal/about" className="minimal-link-step font-mono text-xs">
            Read chapters →
          </Link>
        </div>

        <div className="grid gap-4 border-t border-[var(--q-line)] pt-6 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="font-display text-base font-medium text-[var(--q-ink)]">
              {PROFILE.education.degree}
            </p>
            <p className="font-mono text-xs text-[var(--q-muted)]">
              {PROFILE.education.institution} · {PROFILE.education.period}
            </p>
            <p className="text-sm text-[var(--q-muted)]">{PROFILE.education.location}</p>
          </div>

          {PROFILE.achievements.map((item) => (
            <div key={item.id} className="space-y-1">
              <p className="font-display text-base font-medium text-[var(--q-ink)]">
                {item.title}
              </p>
              <p className="text-sm leading-relaxed text-[var(--q-muted)]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 05 · CONTACT & RESUME */}
      <section id="connect" className="mt-20 sm:mt-24">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--q-muted)]">
            <b className="font-medium text-[var(--q-blue)]">05</b> · Contact &amp; Resume
          </div>
          <Link href="/minimal/contact" className="minimal-link-step font-mono text-xs">
            Open contact page →
          </Link>
        </div>

        <div className="minimal-paper-card px-5 py-6 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-dashed border-[var(--q-line)] pb-5 font-mono text-xs text-[var(--q-ink)]">
            <a href={`mailto:${PROFILE.links.email}`} className="minimal-link-step">
              {PROFILE.links.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="minimal-link-step text-[var(--q-muted)]"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="minimal-link-step"
            >
              LinkedIn ↗
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="minimal-link-step"
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="minimal-link-step"
            >
              Instagram ↗
            </a>
            <a
              href={PROFILE.resume.path}
              download="Parichay_Gupta_Resume.pdf"
              className="minimal-link-step font-semibold text-[var(--q-terra)]"
            >
              Resume PDF ↓
            </a>
          </div>

          <div className="mt-6">
            <MinimalContactForm idPrefix="minimal" />
          </div>
        </div>
      </section>
    </article>
  );
}
