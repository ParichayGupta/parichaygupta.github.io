'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUpRight,
} from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { MagneticButton } from '@/components/MagneticButton';
import { ScrollReveal } from '@/components/ScrollReveal';
import { SkillConstellation } from '@/components/SkillConstellation';
import { TextScatter } from '@/components/TextScatter';
import {
  CosmicProjectCard,
  type CosmicAccent,
  type CosmicCelestial,
} from '@/components/CosmicProjectCard';
import { CosmicOrbitTimeline } from '@/components/CosmicOrbitTimeline';
import { HomeStorySection } from '@/components/HomeStorySection';
import { NextStopCard } from '@/components/NextStopCard';
import { TrajectoryRail, type TrajectorySection } from '@/components/TrajectoryRail';
import { QuoteSection } from '@/components/QuoteSection';
import { SunEmblem } from '@/components/GalaxyEmblems';

const HOME_TRAJECTORY: readonly TrajectorySection[] = [
  { id: 'hero-launchpad', label: 'Launchpad' },
  { id: 'story-log', label: 'Story' },
  { id: 'mission-orbit', label: 'Milestones' },
  { id: 'featured-systems', label: 'Systems' },
  { id: 'next-stop', label: 'Next Stop' },
  { id: 'cosmic-quote', label: 'Quote' },
];

const PROJECT_COSMIC_META: ReadonlyArray<{ accent: CosmicAccent; celestial: CosmicCelestial }> = [
  { accent: 'coral', celestial: 'planet' },
  { accent: 'cyan', celestial: 'comet' },
  { accent: 'amber', celestial: 'galaxy' },
  { accent: 'emerald', celestial: 'satellite' },
];

function TypewriterRoles({ roles }: { roles: string[] }) {
  const reduced = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(roles[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced || roles.length === 0) return;
    const current = roles[roleIdx] ?? '';

    if (!deleting && charIdx === current.length) {
      const pause = setTimeout(() => setDeleting(true), 1700);
      return () => clearTimeout(pause);
    }

    if (deleting && charIdx === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(
      () => setCharIdx((c) => c + (deleting ? -1 : 1)),
      deleting ? 32 : 58
    );
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx, roles, reduced]);

  const text = reduced ? (roles[0] ?? '') : (roles[roleIdx] ?? '').slice(0, charIdx);

  return (
    <span
      style={{ contain: 'layout style' }}
      className="inline-flex min-w-[260px] items-center justify-center rounded-full border border-accent/25 bg-gradient-to-r from-accent/12 via-berry/12 to-sky/12 px-3.5 py-1 font-mono text-xs font-medium text-accent sm:min-w-[310px] sm:text-sm dark:border-sky/30 dark:text-sky"
    >
      <span>{text}</span>
      {!reduced && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-3.5 w-[2px] animate-pulse bg-coral"
        />
      )}
    </span>
  );
}

export function HomeClient() {
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLDivElement | null>(null);
  const projectsRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroRoleY = useTransform(heroScroll, [0, 1], [0, -24]);
  const heroConstellationY = useTransform(heroScroll, [0, 1], [0, 26]);
  const scrollCueOpacity = useTransform(heroScroll, [0, 0.35], [1, 0]);

  const { scrollYProgress: projectsScroll } = useScroll({
    target: projectsRef,
    offset: ['start end', 'end start'],
  });
  const projectsHeaderX = useTransform(projectsScroll, [0, 1], [-12, 12]);

  const featuredProjects = PROFILE.projects.filter((p) => p.featured);
  const isPlayful = !reduced;

  return (
    <div className="bg-notebook-grid overflow-x-clip">
      <TrajectoryRail sections={HOME_TRAJECTORY} />

      {/* Act I · Launchpad Hero with Scroll Depth */}
      <div id="hero-launchpad" ref={heroRef} className="scroll-mt-16">
        <section className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-10">
          {/* Top Centered Signature Header */}
          <div className="mx-auto max-w-6xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-sunny/45 bg-white/90 px-3.5 py-1 font-mono text-xs text-ink shadow-xs dark:border-sunny/40 dark:bg-obsidian-elevated/90 dark:text-chalk">
              <SunEmblem className="h-4 w-4 shrink-0" />
              <span>KPMG Consultant · ex-Cognizant SDE · {PROFILE.yearsExperience} yrs</span>
            </div>

            <h1 className="relative z-20 mt-4 font-script text-[clamp(3.5rem,12vw,11rem)] leading-[1.12] font-extrabold tracking-tight">
              <TextScatter text={PROFILE.name} />
            </h1>

            <div className="mx-auto mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-2">
              <TypewriterRoles roles={PROFILE.roles} />
            </div>

            <p className="mx-auto mt-4 max-w-2xl font-mono text-xs leading-relaxed text-black/70 sm:text-sm dark:text-white/75">
              * engineering resilient Java &amp; Spring Boot microservices, Apache Kafka pipelines,
              React dashboards, and AWS distributed systems across the cloud cosmos.
            </p>
          </div>

          {/* Current Role Card (Solar Core) with Gentle Scroll Lift */}
          <motion.div
            style={reduced ? undefined : { y: heroRoleY }}
            className="mx-auto mt-8 max-w-2xl will-change-transform"
          >
            <motion.div
              animate={isPlayful ? { rotate: -0.6 } : { rotate: 0 }}
              whileHover={reduced ? undefined : { rotate: 0, y: -3 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="sticker-shadow rounded-3xl border border-sunny/60 bg-gradient-to-br from-[#fef3c7] via-[#fff7ed] to-[#fce7f3] p-5 text-stone-900 dark:border-sunny/45 dark:from-amber-950/75 dark:via-obsidian-elevated dark:to-rose-950/45 dark:text-amber-50"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-800 dark:text-sunny">
                <span className="inline-flex items-center gap-1.5">
                  <SunEmblem className="h-4 w-4 shrink-0" />
                  Solar Core · Current Role
                </span>
                <span>May 2024 – Present</span>
              </div>
              <p className="mt-2 font-script text-2xl font-bold sm:text-3xl">
                Consultant @ KPMG Assurance &amp; Consulting
              </p>
              <p className="mt-1 font-mono text-xs leading-relaxed opacity-85">
                Full-stack React + Spring Boot reporting, &gt;90% SSO timeout reduction, 100%
                security vault migration, 50+ prod fixes.
              </p>
            </motion.div>
          </motion.div>

          {/* Enlarged Frameless Interactive Skill Star Constellation with Scroll Parallax */}
          <motion.div
            style={reduced ? undefined : { y: heroConstellationY }}
            className="will-change-transform"
          >
            <SkillConstellation />
          </motion.div>

          {/* Primary Navigation CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              as={Link}
              href="/experience"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral via-berry to-accent px-6 py-3 text-sm font-semibold text-white shadow-md hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Experience</span>
              <span className="font-mono text-[10.5px] opacity-80">· Orbit Log</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              as={Link}
              href="/skills"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/95 px-5 py-3 text-xs font-semibold text-ink hover:border-sky focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-white/15 dark:bg-obsidian-elevated dark:text-chalk"
            >
              <span>Skills</span>
              <span className="font-mono text-[10.5px] opacity-60">· Periodic Table</span>
              <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </MagneticButton>
          </div>

          {/* Scroll Cue into the Story Spine */}
          <motion.div
            style={reduced ? undefined : { opacity: scrollCueOpacity }}
            className="mt-8 flex justify-center"
          >
            <a
              href="#story-log"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/75 px-3.5 py-1.5 font-mono text-[11px] text-black/60 transition-colors hover:border-accent hover:text-accent dark:border-white/10 dark:bg-white/5 dark:text-white/60 dark:hover:border-sky dark:hover:text-sky"
            >
              <span>Scroll to read mission log</span>
              <FiArrowDown className="h-3 w-3 animate-bounce" />
            </a>
          </motion.div>
        </section>
      </div>

      {/* Act II · Scroll-Lit Engineering Story */}
      <div id="story-log" className="scroll-mt-16">
        <HomeStorySection />
      </div>

      {/* Act III · Cosmic Mission Orbit Trajectory */}
      <div className="cv-section">
        <CosmicOrbitTimeline />
      </div>

      {/* Act IV · Featured Exoplanet Projects with Scroll Drift */}
      <section id="featured-systems" ref={projectsRef} className="cv-section scroll-mt-16 mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <motion.div style={reduced ? undefined : { x: projectsHeaderX }}>
              <p className="font-mono text-xs uppercase tracking-widest text-coral dark:text-sunny">
                * Planetary Systems · Recently Built &amp; Shipped
              </p>
              <h2 className="mt-1 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
                Featured Systems &amp; Projects
              </h2>
            </motion.div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 font-mono text-xs font-semibold text-accent hover:bg-accent/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-sky/30 dark:bg-sky/10 dark:text-sky"
            >
              <span>Projects</span>
              <span className="text-[10.5px] opacity-70">· Case Studies</span>
              <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {featuredProjects.map((project, idx) => {
            const meta = PROJECT_COSMIC_META[idx % PROJECT_COSMIC_META.length];
            return (
              <ScrollReveal key={project.id} delay={idx * 0.06} className="h-full">
                <Link href={`/projects?open=${project.id}`} className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-3xl">
                  <CosmicProjectCard
                    title={project.title}
                    subtitle={project.category}
                    badgeText={project.subtitle}
                    summary={project.summary}
                    tech={project.tech.slice(0, 4)}
                    accent={meta.accent}
                    celestial={meta.celestial}
                    headerRight={
                      <FiArrowUpRight className="h-4 w-4 text-black/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent dark:text-white/50 dark:group-hover:text-sky" />
                    }
                    footer={
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink/80 group-hover:text-accent dark:text-slate-200 dark:group-hover:text-sky">
                        Projects · Case Study
                        <FiArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    }
                  />
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Next Stop Planet Card above the Quote */}
      <NextStopCard currentRoute="/" className="pt-10" />

      {/* Random Inspirational Code & Space Quote */}
      <div id="cosmic-quote" className="scroll-mt-16">
        <QuoteSection />
      </div>
    </div>
  );
}
