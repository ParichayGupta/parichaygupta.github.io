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
  FiCheck,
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
import { QuoteSection } from '@/components/QuoteSection';
import {
  SunEmblem,
  PlanetEmblem,
  StarEmblem,
} from '@/components/GalaxyEmblems';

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
  const [airdropDismissed, setAirdropDismissed] = useState(false);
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
      {/* Act I · Launchpad Hero with Scroll Depth */}
      <div ref={heroRef}>
        <section className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14">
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

          {/* Primary Galaxy Navigation CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              as={Link}
              href="/experience"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral via-berry to-accent px-6 py-3 text-sm font-semibold text-white shadow-md hover:opacity-95"
            >
              Explore Orbit History
              <FiArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              as={Link}
              href="/skills"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/95 px-5 py-3 font-mono text-xs font-semibold text-ink hover:border-sky dark:border-white/15 dark:bg-obsidian-elevated dark:text-chalk"
            >
              Cosmic Periodic Table →
            </MagneticButton>
            <MagneticButton
              as={Link}
              href="/explore"
              className="inline-flex items-center gap-2 rounded-full border border-berry/35 bg-white/95 px-5 py-3 font-mono text-xs font-semibold text-berry hover:border-coral dark:border-sunny/35 dark:bg-obsidian-elevated dark:text-sunny"
            >
              Typographic Wall →
            </MagneticButton>
          </div>

          {/* Scroll Cue into the Story Spine */}
          <motion.div
            style={reduced ? undefined : { opacity: scrollCueOpacity }}
            className="mt-8 flex justify-center"
          >
            <a
              href="#story-log"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/75 px-3.5 py-1.5 font-mono text-[11px] text-black/60 backdrop-blur-xs transition-colors hover:border-accent hover:text-accent dark:border-white/10 dark:bg-white/5 dark:text-white/60 dark:hover:border-sky dark:hover:text-sky"
            >
              <span>Scroll to read mission log</span>
              <FiArrowDown className="h-3 w-3 animate-bounce" />
            </a>
          </motion.div>
        </section>
      </div>

      {/* Act II · Scroll-Lit Engineering Story */}
      <div id="story-log">
        <HomeStorySection />
      </div>

      {/* Act III · Cosmic Mission Orbit Trajectory */}
      <div className="cv-section">
        <CosmicOrbitTimeline />
      </div>

      {/* Act IV · Featured Exoplanet Projects with Scroll Drift */}
      <section ref={projectsRef} className="cv-section mx-auto max-w-6xl px-4 py-6 sm:px-6">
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
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 font-mono text-xs font-semibold text-accent hover:bg-accent/15 dark:border-sky/30 dark:bg-sky/10 dark:text-sky"
            >
              View all + architectures
              <FiArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {featuredProjects.map((project, idx) => {
            const meta = PROJECT_COSMIC_META[idx % PROJECT_COSMIC_META.length];
            return (
              <ScrollReveal key={project.id} delay={idx * 0.06} className="h-full">
                <Link href={`/projects?open=${project.id}`} className="block h-full">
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
                        Explore case study &amp; architecture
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

      {/* Moved Left-Section Galaxy Cards at the Bottom of the Home Page */}
      <section className="cv-section mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
        <ScrollReveal>
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-accent dark:text-sky">
              * Deep-Space Highlights &amp; Subspace Dock
            </p>
          </div>

          <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Git History Orbit Portal */}
            <motion.div
              animate={isPlayful ? { rotate: 0.9 } : { rotate: 0 }}
              whileHover={reduced ? undefined : { scale: 1.02, rotate: 0 }}
              className="flex"
            >
              <Link
                href="/experience"
                className="sticker-shadow flex w-full items-center gap-3.5 rounded-2xl border border-emerald-400/45 bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-500 p-5 text-white transition-shadow hover:shadow-lg"
              >
                <SunEmblem className="h-9 w-9 shrink-0" />
                <div>
                  <div className="font-mono text-xs font-bold">Orbit_Commit_Log</div>
                  <div className="mt-0.5 font-mono text-[11px] opacity-90">
                    KPMG · Cognizant History →
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Story Chapters & Craft Portal */}
            <motion.div
              animate={isPlayful ? { rotate: -0.9 } : { rotate: 0 }}
              whileHover={reduced ? undefined : { scale: 1.02, rotate: 0 }}
              className="flex"
            >
              <Link
                href="/about"
                className="sticker-shadow flex w-full items-center gap-3.5 rounded-2xl border border-pink-400/45 bg-gradient-to-br from-fuchsia-500 via-rose-500 to-amber-500 p-5 text-white transition-shadow hover:shadow-lg"
              >
                <StarEmblem className="h-9 w-9 shrink-0" color="#fef08a" />
                <div>
                  <div className="font-mono text-xs font-bold">Origin_Chapters</div>
                  <div className="mt-0.5 font-mono text-[11px] opacity-90">
                    Scaler Streak &amp; Journey →
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Selected Works Exoplanet Portal */}
            <motion.div
              animate={isPlayful ? { rotate: 0.8 } : { rotate: 0 }}
              whileHover={reduced ? undefined : { scale: 1.02, rotate: 0 }}
              className="flex"
            >
              <Link
                href="/projects"
                className="sticker-shadow flex w-full items-center gap-3.5 rounded-2xl border border-sky/45 bg-gradient-to-br from-sky-400 via-accent to-purple-600 p-5 text-white transition-shadow hover:shadow-lg"
              >
                <PlanetEmblem
                  className="h-10 w-10 shrink-0"
                  from="#fbbf24"
                  to="#ff6b4a"
                  ringColor="#ffffff"
                />
                <div>
                  <div className="font-mono text-xs font-bold">Selected_Works</div>
                  <div className="mt-0.5 font-mono text-[11px] opacity-90">
                    4 Planetary Systems →
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Subspace Beacon AirDrop Card */}
            {!airdropDismissed ? (
              <motion.div
                animate={isPlayful ? { rotate: -0.8 } : { rotate: 0 }}
                whileHover={reduced ? undefined : { rotate: 0, y: -2 }}
                className="sticker-shadow flex flex-col justify-between overflow-hidden rounded-2xl border border-coral/40 bg-white dark:border-coral/40 dark:bg-obsidian-elevated"
              >
                <div className="bg-gradient-to-r from-coral via-berry to-sunny px-4 py-3 text-white">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider">
                    Subspace Signal · Connect
                  </div>
                  <div className="mt-0.5 text-sm font-semibold">Let&apos;s build together!</div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-black/10 font-mono text-[11px] dark:divide-white/10">
                  <button
                    type="button"
                    onClick={() => setAirdropDismissed(true)}
                    className="py-2.5 text-black/60 hover:bg-black/5 dark:text-white/60 dark:hover:bg-white/5"
                  >
                    Decline
                  </button>
                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-1 py-2.5 font-semibold text-accent hover:bg-accent/10 dark:text-sky"
                  >
                    <FiCheck className="h-3 w-3" />
                    Accept
                  </Link>
                </div>
              </motion.div>
            ) : (
              <button
                type="button"
                onClick={() => setAirdropDismissed(false)}
                className="rounded-2xl border border-dashed border-coral/40 p-5 font-mono text-xs text-coral hover:bg-coral/5"
              >
                Restore Subspace Signal ↺
              </button>
            )}
          </div>
        </ScrollReveal>
      </section>

      {/* Random Inspirational Code & Space Quote */}
      <QuoteSection />
    </div>
  );
}
