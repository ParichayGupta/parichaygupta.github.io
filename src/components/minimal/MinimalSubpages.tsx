'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PROFILE, type SkillCategoryId } from '@/data/profile';
import { MinimalContactForm } from '@/components/minimal/MinimalContactForm';
import {
  PixelBriefcase,
  PixelNowIcon,
  PixelTape,
  PixelTrophy,
  PixelWaveHand,
} from '@/components/minimal/MinimalSprites';
import { MINIMAL_NAV_ITEMS } from '@/components/MinimalShell';

function MinimalPageHeader({
  eyebrow,
  title,
  italicWord,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  italicWord: string;
  subtitle: string;
}) {
  return (
    <header className="pt-14 pb-8 sm:pt-20">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.1em] text-[var(--q-blue)]">
        {eyebrow}
      </p>
      <h1 className="font-display text-[clamp(2rem,4.8vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--q-ink)]">
        {title}{' '}
        <span className="minimal-dashed-underline font-serif text-[1.1em] italic font-normal">
          {italicWord}
        </span>
      </h1>
      <p className="mt-4 max-w-[600px] text-[16px] leading-relaxed text-[var(--q-muted)]">
        {subtitle}
      </p>
    </header>
  );
}

/** /minimal/explore — Typographic blueprint index of all tabs & pages */
export function MinimalExploreView() {
  const [filter, setFilter] = useState('');
  const filtered = MINIMAL_NAV_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(filter.trim().toLowerCase())
  );

  return (
    <section className="pb-6">
      <MinimalPageHeader
        eyebrow="Blueprint Index"
        title="Portfolio"
        italicWord="directory"
        subtitle="Every route and section of Parichay Gupta's portfolio in the blueprint aesthetic."
      />

      <div className="mb-8">
        <label htmlFor="minimal-wall-filter" className="sr-only">
          Filter routes
        </label>
        <input
          id="minimal-wall-filter"
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter sections (skills, projects, experience...)"
          className="w-full border border-[var(--q-ink)] bg-[var(--q-card)] px-3.5 py-2.5 font-mono text-xs text-[var(--q-ink)] placeholder:text-[var(--q-muted)] focus:border-[var(--q-blue)] focus:outline-none sm:max-w-sm"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {filtered.map((item, idx) => (
          <Link
            key={item.to}
            href={item.to}
            className="minimal-paper-card group block px-5 pt-7 pb-5 transition-transform hover:-translate-y-0.5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2"
            >
              <PixelTape />
            </span>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--q-muted)]">
              0{idx + 1} · Route
            </p>
            <h2 className="mt-1.5 font-display text-xl font-medium text-[var(--q-ink)] group-hover:text-[var(--q-blue)]">
              {item.label}
            </h2>
            <p className="mt-2 font-mono text-xs text-[var(--q-terra)]">{item.to} →</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** /minimal/skills — Blueprint periodic matrix & role/project usage inspector */
export function MinimalSkillsView() {
  const [category, setCategory] = useState<SkillCategoryId>('all');
  const [selectedId, setSelectedId] = useState(PROFILE.skills[0]?.id ?? 'java');

  const visibleSkills = useMemo(
    () =>
      category === 'all'
        ? PROFILE.skills
        : PROFILE.skills.filter((s) => s.category === category),
    [category]
  );

  const selected = useMemo(
    () => PROFILE.skills.find((s) => s.id === selectedId) || visibleSkills[0] || PROFILE.skills[0],
    [selectedId, visibleSkills]
  );

  const usedInExperience = useMemo(
    () => PROFILE.experience.filter((e) => selected?.experienceIds?.includes(e.id)),
    [selected]
  );
  const usedInProjects = useMemo(
    () => PROFILE.projects.filter((p) => selected?.projectIds?.includes(p.id)),
    [selected]
  );

  return (
    <section className="pb-6">
      <MinimalPageHeader
        eyebrow="01 · Engineering Matrix"
        title="Skills &"
        italicWord="tooling"
        subtitle="Select any element to see the production roles and case studies where it was applied."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {PROFILE.skillCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={`border px-3 py-1 font-mono text-xs transition-colors ${
              category === cat.id
                ? 'border-[var(--q-ink)] bg-[var(--q-ink)] text-[var(--q-card)]'
                : 'border-[var(--q-line)] bg-[var(--q-card)] text-[var(--q-ink)] hover:border-[var(--q-blue)]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {visibleSkills.map((skill) => {
            const active = selected?.id === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => setSelectedId(skill.id)}
                className={`border p-3 text-left transition-all ${
                  active
                    ? 'minimal-tag-pill border-[var(--q-ink)]'
                    : 'border-[var(--q-line)] bg-[var(--q-card)] hover:border-[var(--q-ink)]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--q-muted)]">
                  <span>{String(skill.number ?? 0).padStart(2, '0')}</span>
                  <span className="text-[var(--q-blue)]">{skill.symbol || '•'}</span>
                </div>
                <p className="mt-1.5 font-display text-sm font-medium text-[var(--q-ink)]">
                  {skill.name}
                </p>
                <p className="mt-0.5 font-mono text-[10.5px] text-[var(--q-muted)]">
                  {skill.groupLabel || skill.category}
                </p>
              </button>
            );
          })}
        </div>

        {selected && (
          <aside className="minimal-paper-card h-fit px-5 pt-7 pb-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2"
            >
              <PixelTape />
            </span>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--q-terra)]">
              {selected.symbol || '•'} · #{selected.number ?? '—'} ·{' '}
              {selected.groupLabel || selected.category}
            </p>
            <h2 className="mt-1 font-display text-xl font-medium text-[var(--q-ink)]">
              {selected.name}
            </h2>
            {selected.note && (
              <p className="mt-2 text-xs leading-relaxed text-[var(--q-muted)]">{selected.note}</p>
            )}

            {usedInExperience.length > 0 && (
              <div className="mt-5 border-t border-dashed border-[var(--q-line)] pt-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--q-blue)]">
                  Production Roles
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[var(--q-ink)]">
                  {usedInExperience.map((job) => (
                    <li key={job.id}>
                      {job.role} · <span className="text-[var(--q-muted)]">{job.company}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {usedInProjects.length > 0 && (
              <div className="mt-4 border-t border-dashed border-[var(--q-line)] pt-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--q-terra)]">
                  Projects
                </p>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {usedInProjects.map((proj) => (
                    <li key={proj.id}>
                      <Link
                        href={`/minimal/projects?open=${proj.id}`}
                        className="minimal-link-step text-[var(--q-ink)]"
                      >
                        {proj.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        )}
      </div>
    </section>
  );
}

/** /minimal/experience — Blueprint timeline & collapsible commit diffs */
export function MinimalExperienceView() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    kpmg: true,
    cognizant: true,
  });

  return (
    <section className="pb-6">
      <MinimalPageHeader
        eyebrow="02 · Career Log"
        title="Work"
        italicWord="experience"
        subtitle={`${PROFILE.yearsExperience} years shipping scalable Java microservices, event-driven architecture, and full-stack platforms.`}
      />

      <div className="space-y-8 border-l border-dashed border-[var(--q-line)] pl-5 sm:pl-7">
        {PROFILE.experience.map((job) => {
          const isOpen = Boolean(expanded[job.id]);
          return (
            <div key={job.id} className="minimal-paper-card relative px-5 pt-7 pb-5 sm:px-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2"
              >
                <PixelTape />
              </span>

              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--q-blue)]">
                    {job.commitHash} · {job.company}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-medium text-[var(--q-ink)]">
                    {job.role}
                  </h2>
                </div>
                <span className="font-mono text-xs text-[var(--q-terra)]">{job.period}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--q-muted)]">{job.summary}</p>

              <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
                {job.highlights.map((h) => (
                  <span
                    key={h.metric}
                    className="border border-[var(--q-line)] bg-[var(--q-bg)] px-2.5 py-0.5 text-[var(--q-ink)]"
                  >
                    {h.metric}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setExpanded((p) => ({ ...p, [job.id]: !isOpen }))}
                className="minimal-link-step mt-4 font-mono text-xs text-[var(--q-blue)]"
              >
                {isOpen ? 'Hide commit diff ↑' : `Show ${job.highlights.length} key impacts ↓`}
              </button>

              {isOpen && (
                <ul className="mt-4 space-y-2 border-t border-dashed border-[var(--q-line)] pt-4 font-mono text-xs leading-relaxed text-[var(--q-ink)]">
                  {job.highlights.map((line) => (
                    <li key={line.text} className="flex gap-2">
                      <span className="shrink-0 text-[var(--q-terra)]">+</span>
                      <span>
                        <strong className="font-medium text-[var(--q-blue)]">
                          [{line.metric}]
                        </strong>{' '}
                        {line.text}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

const MINIMAL_PROJECT_CATEGORIES = ['all', 'Full Stack', 'Backend', 'Enterprise'] as const;

/** /minimal/projects — Filterable taped paper project case studies */
function MinimalProjectsInner() {
  const searchParams = useSearchParams();
  const initialOpen = searchParams?.get('open') || PROFILE.projects[0]?.id || null;
  const [category, setCategory] = useState<(typeof MINIMAL_PROJECT_CATEGORIES)[number]>('all');
  const [openId, setOpenId] = useState<string | null>(initialOpen);

  const visible = useMemo(
    () =>
      category === 'all'
        ? PROFILE.projects
        : PROFILE.projects.filter((p) => p.category === category),
    [category]
  );

  return (
    <section className="pb-6">
      <MinimalPageHeader
        eyebrow="03 · Selected Case Studies"
        title="Engineering"
        italicWord="projects"
        subtitle="Problem, solution, and measured system impact across backend concurrency and full-stack platforms."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {MINIMAL_PROJECT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`border px-3 py-1 font-mono text-xs transition-colors ${
              category === cat
                ? 'border-[var(--q-ink)] bg-[var(--q-ink)] text-[var(--q-card)]'
                : 'border-[var(--q-line)] bg-[var(--q-card)] text-[var(--q-ink)] hover:border-[var(--q-blue)]'
            }`}
          >
            {cat === 'all' ? 'All Projects' : cat}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {visible.map((proj, idx) => {
          const isOpen = openId === proj.id;
          return (
            <div key={proj.id} className="minimal-paper-card relative px-5 pt-7 pb-5 sm:px-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2"
              >
                <PixelTape />
              </span>

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--q-muted)]">
                  0{idx + 1} · {proj.category} · {proj.subtitle}
                </p>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : proj.id)}
                  className="minimal-link-step font-mono text-xs text-[var(--q-blue)]"
                >
                  {isOpen ? 'Collapse −' : 'Read case study +'}
                </button>
              </div>

              <h2 className="mt-1.5 font-display text-xl font-medium text-[var(--q-ink)]">
                {proj.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--q-muted)]">{proj.summary}</p>

              <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px]">
                {proj.tech.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--q-line)] bg-[var(--q-bg)] px-2 py-0.5 text-[var(--q-ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {isOpen && (
                <div className="mt-5 grid gap-4 border-t border-dashed border-[var(--q-line)] pt-4 sm:grid-cols-3">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--q-terra)]">
                      Problem
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--q-ink)]">
                      {proj.problem}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--q-blue)]">
                      Solution
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--q-ink)]">
                      {proj.solution}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--q-muted)]">
                      Impact
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--q-ink)]">
                      {proj.impact}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function MinimalProjectsView() {
  return (
    <Suspense fallback={<div className="py-16 font-mono text-xs text-[var(--q-muted)]">Loading projects...</div>}>
      <MinimalProjectsInner />
    </Suspense>
  );
}

/** /minimal/about — Editorial chapters, Education & Achievements */
export function MinimalAboutView() {
  return (
    <section className="pb-6">
      <MinimalPageHeader
        eyebrow="04 · Story & Credentials"
        title="About"
        italicWord="Parichay"
        subtitle={PROFILE.headlineSubtitle}
      />

      <div className="space-y-6">
        {PROFILE.aboutChapters.map((chap) => (
          <div key={chap.chapter} className="minimal-paper-card px-5 pt-6 pb-5 sm:px-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--q-blue)]">
              <PixelNowIcon className="h-3.5 w-3.5" />
              <span>Chapter {chap.chapter}</span>
            </div>
            <h2 className="mt-1.5 font-display text-xl font-medium text-[var(--q-ink)]">
              {chap.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--q-muted)]">{chap.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="minimal-paper-card px-5 py-6">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--q-terra)]">
            <PixelBriefcase className="h-3.5 w-3.5" />
            <span>Education</span>
          </div>
          <h3 className="mt-2 font-display text-lg font-medium text-[var(--q-ink)]">
            {PROFILE.education.degree}
          </h3>
          <p className="mt-1 text-sm text-[var(--q-muted)]">{PROFILE.education.institution}</p>
          <p className="mt-1 font-mono text-xs text-[var(--q-muted)]">
            {PROFILE.education.location} · {PROFILE.education.period}
          </p>
        </div>

        {PROFILE.achievements.map((item) => (
          <div key={item.id} className="minimal-paper-card px-5 py-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--q-blue)]">
              <PixelTrophy className="h-3.5 w-3.5" />
              <span>Milestone</span>
            </div>
            <h3 className="mt-2 font-display text-lg font-medium text-[var(--q-ink)]">
              {item.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[var(--q-muted)]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** /minimal/contact — Blueprint links, Resume download & working contact API form */
export function MinimalContactView() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(PROFILE.links.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section className="pb-6">
      <MinimalPageHeader
        eyebrow="05 · Get In Touch"
        title="Contact &"
        italicWord="resume"
        subtitle="Direct links plus a fast message dispatch form backed by the Spring Boot contact service."
      />

      <div className="minimal-paper-card mb-8 flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-5 font-mono text-xs sm:px-6">
        <span className="inline-flex items-center gap-2 text-[var(--q-ink)]">
          <PixelWaveHand className="h-3.5 w-3.5" />
          <a href={`mailto:${PROFILE.links.email}`} className="minimal-link-step">
            {PROFILE.links.email}
          </a>
        </span>
        <button type="button" onClick={copyEmail} className="minimal-link-step text-[var(--q-muted)]">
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

      <div className="minimal-paper-card px-5 py-6 sm:px-6">
        <MinimalContactForm idPrefix="mc" rows={4} />
      </div>
    </section>
  );
}
