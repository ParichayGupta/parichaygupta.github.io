'use client';

import Link from 'next/link';
import { FiArrowDown, FiArrowRight } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { TextScatter } from '@/components/TextScatter';
import { SkillConstellation } from '@/components/SkillConstellation';
import { QuoteSection } from '@/components/QuoteSection';
import { TrajectoryRail, type TrajectorySection } from '@/components/TrajectoryRail';

const HOME_TRAJECTORY: readonly TrajectorySection[] = [
  { id: 'hero-hi', label: 'Hi' },
  { id: 'hero-skills', label: 'Skills' },
  { id: 'hero-path', label: 'Path' },
  { id: 'hero-projects', label: 'Projects' },
  { id: 'hero-hello', label: 'Hello' },
  { id: 'cosmic-quote', label: 'Quote' },
];

const CAREER_PATH = [
  {
    place: 'College in Indore',
    years: '2016 – 2020',
    line: 'Learned Java and core computer science.',
    border: 'border-indigo-400/35 dark:border-indigo-400/30',
    accent: 'text-indigo-600 dark:text-indigo-300',
  },
  {
    place: 'Cognizant',
    years: '2020 – 2024',
    line: 'Built high-scale APIs and Kafka streams.',
    border: 'border-sky/40 dark:border-sky/30',
    accent: 'text-sky-700 dark:text-sky',
  },
  {
    place: 'KPMG',
    years: '2024 – Present',
    line: 'Lead full-stack reporting and cloud security.',
    border: 'border-amber-400/45 dark:border-sunny/35',
    accent: 'text-amber-700 dark:text-sunny',
  },
] as const;

const HOME_STATS = [
  {
    value: '6 years',
    detail: 'Building production software',
    grad: 'from-coral/60 via-sunny/50 to-amber-400/50',
    surface: 'from-orange-50/90 via-white to-amber-50/90 dark:from-[#211216]/95 dark:via-[#171226]/95 dark:to-[#1d1710]/95',
    color: 'text-coral dark:text-sunny',
  },
  {
    value: '100k+ daily users',
    detail: 'Served by core Java APIs',
    grad: 'from-accent/60 via-sky/55 to-cyan-400/55',
    surface: 'from-indigo-50/90 via-white to-sky-50/90 dark:from-[#121230]/95 dark:via-[#151332]/95 dark:to-[#0c1c2e]/95',
    color: 'text-accent dark:text-sky',
  },
  {
    value: '480+ problems solved',
    detail: 'Consistent DSA practice',
    grad: 'from-mint/60 via-teal-400/55 to-sky/55',
    surface: 'from-emerald-50/90 via-white to-teal-50/90 dark:from-[#0c211c]/95 dark:via-[#11192a]/95 dark:to-[#0c1d28]/95',
    color: 'text-emerald-700 dark:text-mint',
  },
] as const;

const PROJECT_BORDERS = [
  {
    border: 'from-coral/55 via-berry/45 to-accent/50',
    surface: 'from-rose-50/85 via-white to-indigo-50/80 dark:from-[#201020]/95 dark:via-[#171229]/95 dark:to-[#13122c]/95',
  },
  {
    border: 'from-sky/60 via-accent/45 to-mint/50',
    surface: 'from-sky-50/85 via-white to-emerald-50/80 dark:from-[#0e1a2e]/95 dark:via-[#15142d]/95 dark:to-[#0e201d]/95',
  },
  {
    border: 'from-sunny/65 via-coral/50 to-berry/45',
    surface: 'from-amber-50/85 via-white to-orange-50/80 dark:from-[#22170e]/95 dark:via-[#1a1324]/95 dark:to-[#211119]/95',
  },
] as const;

export function HomeClient() {
  const featuredProjects = PROFILE.projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="bg-notebook-grid overflow-x-clip">
      <TrajectoryRail sections={HOME_TRAJECTORY} />

      <div className="mx-auto max-w-[1100px] space-y-14 px-4 sm:space-y-24 sm:px-6">
        {/* 1. Hi */}
        <section
          id="hero-hi"
          className="scroll-mt-16 flex min-h-[calc(100svh-112px)] flex-col items-center justify-center py-8 text-center"
        >
          <h1 className="relative z-20 font-script text-[clamp(3.5rem,12vw,11rem)] leading-[1.12] font-extrabold tracking-tight">
            <TextScatter text={PROFILE.name} />
          </h1>

          <p className="mt-4 font-serif text-2xl tracking-tight text-ink sm:text-3xl dark:text-chalk">
            Full Stack Engineer
          </p>

          <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-black/70 sm:text-lg dark:text-white/75">
            I build apps that stay fast when lots of people use them.
          </p>

          <a
            href="#hero-skills"
            aria-label="Scroll to What I can do"
            className="mt-8 inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-white/85 text-black/65 transition-colors hover:border-accent hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-white/15 dark:bg-white/10 dark:text-white/70 dark:hover:border-sky dark:hover:text-sky"
          >
            <FiArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
          </a>
        </section>

        {/* 2. What I can do */}
        <section id="hero-skills" className="scroll-mt-16 flex flex-col items-center text-center">
          <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
            What I can do
          </h2>

          <div className="w-full">
            <SkillConstellation />
          </div>

          <Link
            href="/skills"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/95 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-white/15 dark:bg-obsidian-elevated dark:text-chalk dark:hover:border-sky"
          >
            <span>All skills</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* 3. Where I've been */}
        <section id="hero-path" className="scroll-mt-16 flex flex-col items-center text-center">
          <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
            Where I&apos;ve been
          </h2>

          <ol className="mt-8 grid w-full items-stretch gap-4 sm:grid-cols-3">
            {CAREER_PATH.map((stop, idx) => (
              <li
                key={stop.place}
                className={`relative flex flex-col justify-between rounded-3xl border bg-white/90 p-6 text-left shadow-xs dark:bg-obsidian-elevated/90 ${stop.border}`}
              >
                <div>
                  <span className={`font-mono text-xs font-semibold ${stop.accent}`}>
                    {stop.years}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl tracking-tight text-ink dark:text-chalk">
                    {stop.place}
                  </h3>
                </div>
                <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-black/70 dark:text-white/75">
                  {stop.line}
                </p>
                {idx < CAREER_PATH.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -right-3 z-10 hidden -translate-y-1/2 font-mono text-xs font-bold text-black/35 sm:inline dark:text-white/35"
                  >
                    &gt;
                  </span>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-6 grid w-full items-stretch gap-4 sm:grid-cols-3">
            {HOME_STATS.map((stat) => (
              <div
                key={stat.value}
                className={`rounded-3xl bg-gradient-to-br p-[1.5px] shadow-xs ${stat.grad}`}
              >
                <div
                  className={`flex h-full flex-col justify-center rounded-[22.5px] bg-gradient-to-br p-6 text-center ${stat.surface}`}
                >
                  <div className={`font-serif text-3xl tracking-tight sm:text-4xl ${stat.color}`}>
                    {stat.value}
                  </div>
                  <p className="mt-1.5 text-sm text-black/70 dark:text-white/75">
                    {stat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/experience"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/95 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-white/15 dark:bg-obsidian-elevated dark:text-chalk dark:hover:border-mint"
          >
            <span>My experience</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* 4. What I built */}
        <section id="hero-projects" className="scroll-mt-16 flex flex-col items-center text-center">
          <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
            What I built
          </h2>

          <div className="mt-8 grid w-full items-stretch gap-6 md:grid-cols-3">
            {featuredProjects.map((project, idx) => {
              const style = PROJECT_BORDERS[idx % PROJECT_BORDERS.length];
              return (
                <Link
                  key={project.id}
                  href={`/projects?open=${project.id}`}
                  className={`group flex h-full rounded-3xl bg-gradient-to-br p-[1.5px] text-left shadow-xs transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${style.border}`}
                >
                  <article
                    className={`flex h-full w-full flex-col justify-between rounded-[22.5px] bg-gradient-to-br p-6 ${style.surface}`}
                  >
                    <h3 className="font-serif text-2xl tracking-tight text-ink group-hover:text-accent dark:text-white dark:group-hover:text-sky">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-[55ch] text-sm leading-relaxed text-black/75 dark:text-slate-200/85">
                      {project.summary}
                    </p>
                  </article>
                </Link>
              );
            })}
          </div>

          <Link
            href="/projects"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/95 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-berry focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-white/15 dark:bg-obsidian-elevated dark:text-chalk dark:hover:border-pink-400"
          >
            <span>All projects</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* 5. Say hello */}
        <section id="hero-hello" className="scroll-mt-16 flex flex-col items-center text-center">
          <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
            Say hello
          </h2>
          <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-black/70 dark:text-white/75">
            Have a role, project, or engineering problem in mind? Let&apos;s talk.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral via-berry to-accent px-7 py-3 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Contact</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* 6. Quote, at the very bottom */}
        <div id="cosmic-quote" className="scroll-mt-16">
          <QuoteSection className="!max-w-none !px-0" />
        </div>
      </div>
    </div>
  );
}
