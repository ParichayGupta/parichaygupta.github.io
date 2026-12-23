'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  useInView,
  useReducedMotion,
  animate,
} from 'motion/react';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
} from 'react-icons/fi';
import { PROFILE, type StatItem } from '@/data/profile';
import { MagneticButton } from '@/components/MagneticButton';
import { ScrollReveal } from '@/components/ScrollReveal';
import { SkillConstellation } from '@/components/SkillConstellation';
import { TextScatter } from '@/components/TextScatter';
import {
  SunEmblem,
  PlanetEmblem,
  NebulaEmblem,
  StarEmblem,
  MagnetosphereEmblem,
} from '@/components/GalaxyEmblems';

interface StatTheme {
  card: string;
  num: string;
  badge: string;
  cosmicName: string;
}

const STAT_THEMES: StatTheme[] = [
  {
    card: 'border-sunny/45 bg-gradient-to-br from-sunny/18 via-white/95 to-coral/12 dark:from-sunny/18 dark:via-obsidian-elevated/95 dark:to-coral/12',
    num: 'text-amber-600 dark:text-sunny',
    badge: 'bg-sunny/25 text-amber-900 dark:text-sunny',
    cosmicName: 'Solar Core',
  },
  {
    card: 'border-sky/40 bg-gradient-to-br from-sky/16 via-white/95 to-accent/12 dark:from-sky/18 dark:via-obsidian-elevated/95 dark:to-accent/12',
    num: 'text-sky-600 dark:text-sky',
    badge: 'bg-sky/18 text-sky-800 dark:text-sky',
    cosmicName: 'Supernova Scale',
  },
  {
    card: 'border-berry/35 bg-gradient-to-br from-berry/15 via-white/95 to-sunny/12 dark:from-berry/18 dark:via-obsidian-elevated/95 dark:to-sunny/10',
    num: 'text-berry',
    badge: 'bg-berry/15 text-berry',
    cosmicName: 'Pulsar Streak',
  },
  {
    card: 'border-mint/40 bg-gradient-to-br from-mint/16 via-white/95 to-sky/12 dark:from-mint/18 dark:via-obsidian-elevated/95 dark:to-sky/10',
    num: 'text-emerald-600 dark:text-mint',
    badge: 'bg-mint/18 text-emerald-800 dark:text-mint',
    cosmicName: 'Shield Sphere',
  },
];

const FEATURED_PLANETS = [
  {
    ribbon: 'from-coral via-berry to-accent',
    from: '#ff6b4a',
    to: '#ec4899',
    ring: '#fbbf24',
    world: 'Planet · Production Core',
  },
  {
    ribbon: 'from-sky via-accent to-mint',
    from: '#38bdf8',
    to: '#5b4bff',
    ring: '#10b981',
    world: 'Exoplanet · High Scale',
  },
  {
    ribbon: 'from-sunny via-coral to-berry',
    from: '#fbbf24',
    to: '#ff6b4a',
    ring: '#38bdf8',
    world: 'Orbit · Full Stack',
  },
] as const;

function renderStatEmblem(statId: string) {
  switch (statId) {
    case 'exp':
      return <SunEmblem className="h-7 w-7" />;
    case 'dau':
      return <PlanetEmblem className="h-7 w-7" from="#38bdf8" to="#5b4bff" ringColor="#ff6b4a" />;
    case 'dsa':
      return <StarEmblem className="h-6 w-6" color="#ec4899" />;
    default:
      return <MagnetosphereEmblem className="h-7 w-7" />;
  }
}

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
    <span className="inline-flex items-center rounded-full border border-accent/25 bg-gradient-to-r from-accent/12 via-berry/12 to-sky/12 px-3.5 py-1 font-mono text-xs font-medium text-accent sm:text-sm dark:border-sky/30 dark:text-sky">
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

function CountUpStat({ stat, index }: { stat: StatItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(
    reduced ? stat.value.toFixed(stat.decimals) : (0).toFixed(stat.decimals)
  );
  const theme = STAT_THEMES[index % STAT_THEMES.length];

  useEffect(() => {
    if (!inView || reduced) {
      if (reduced) setDisplay(stat.value.toFixed(stat.decimals));
      return;
    }
    const controls = animate(0, stat.value, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest.toFixed(stat.decimals)),
    });
    return () => controls.stop();
  }, [inView, reduced, stat.value, stat.decimals]);

  return (
    <div
      ref={ref}
      className={`sticker-shadow rounded-3xl border p-5 backdrop-blur-xs transition-transform hover:-translate-y-1 ${theme.card}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${theme.badge}`}>
          0{index + 1} · {theme.cosmicName}
        </span>
        {renderStatEmblem(stat.id)}
      </div>
      <div className={`mt-2 font-serif text-4xl tracking-tight sm:text-5xl ${theme.num}`}>
        {display}
        <span>{stat.suffix}</span>
      </div>
      <div className="mt-2 text-sm font-bold text-ink dark:text-chalk">
        {stat.label}
      </div>
      <div className="mt-0.5 font-mono text-xs text-black/60 dark:text-white/60">
        {stat.detail}
      </div>
    </div>
  );
}

export function HomeClient() {
  const reduced = useReducedMotion();
  const [airdropDismissed, setAirdropDismissed] = useState(false);

  const featuredProjects = PROFILE.projects.filter((p) => p.featured);
  const isPlayful = !reduced;

  return (
    <div className="bg-notebook-grid overflow-x-clip">
      {/* Colorful Galaxy Hero */}
      <div>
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

          {/* Current Role Card (Solar Core) Positioned Directly Above the Star Constellation */}
          <div className="mx-auto mt-8 max-w-2xl">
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
          </div>

          {/* Enlarged Frameless Interactive Skill Star Constellation Directly Under Name & Current Role */}
          <SkillConstellation />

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
        </section>
      </div>

      {/* Cosmic Telemetry Stats */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.stats.map((stat, idx) => (
              <CountUpStat key={stat.id} stat={stat} index={idx} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Featured Exoplanet Projects */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-coral dark:text-sunny">
                * Planetary Systems · Recently Built &amp; Shipped
              </p>
              <h2 className="mt-1 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
                Featured Systems &amp; Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 font-mono text-xs font-semibold text-accent hover:bg-accent/15 dark:border-sky/30 dark:bg-sky/10 dark:text-sky"
            >
              View all + architectures
              <FiArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-3">
          {featuredProjects.map((project, idx) => {
            const planet = FEATURED_PLANETS[idx % FEATURED_PLANETS.length];
            return (
              <ScrollReveal key={project.id} delay={idx * 0.06}>
                <Link
                  href={`/projects?open=${project.id}`}
                  className="sticker-shadow group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-white/95 backdrop-blur-xs transition-all hover:-translate-y-1.5 dark:border-white/12 dark:bg-obsidian-elevated/95"
                >
                  <div className={`h-2 w-full bg-gradient-to-r ${planet.ribbon}`} />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <PlanetEmblem
                            className="h-6 w-6 shrink-0 transition-transform duration-200 group-hover:scale-110"
                            from={planet.from}
                            to={planet.to}
                            ringColor={planet.ring}
                          />
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-coral dark:text-sunny">
                            {project.subtitle}
                          </span>
                        </div>
                        <FiArrowUpRight className="h-4 w-4 text-black/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent dark:text-white/40 dark:group-hover:text-sky" />
                      </div>
                      <h3 className="mt-2 text-lg font-bold tracking-tight text-ink dark:text-chalk">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-black/65 dark:text-white/65">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-black/10 bg-paper px-2.5 py-0.5 font-mono text-[11px] text-black/75 dark:border-white/12 dark:bg-obsidian dark:text-white/75"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Moved Left-Section Galaxy Cards at the Bottom of the Home Page */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
        <ScrollReveal>
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-accent dark:text-sky">
              * Deep-Space Highlights &amp; Subspace Dock
            </p>
          </div>

          <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Pulsar DSA Streak Card */}
            <motion.div
              animate={isPlayful ? { rotate: 1 } : { rotate: 0 }}
              whileHover={reduced ? undefined : { rotate: 0, y: -3 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="sticker-shadow flex flex-col justify-between rounded-2xl border border-sky/40 bg-gradient-to-br from-white via-white to-sky/15 p-5 dark:border-sky/35 dark:from-obsidian-elevated dark:via-obsidian-elevated dark:to-sky/10"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block rounded-full bg-sky/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-700 dark:text-sky">
                  Pulsar · DSA Orbit
                </span>
                <StarEmblem className="h-5 w-5" color="#38bdf8" />
              </div>
              <div className="mt-3 font-script text-3xl font-bold text-ink dark:text-chalk">
                480+ Solved
              </div>
              <p className="mt-1 font-mono text-[11px] text-black/60 dark:text-white/65">
                599-day streak on Scaler
              </p>
            </motion.div>

            {/* Nebula Core Scale Card */}
            <motion.div
              animate={isPlayful ? { rotate: -1 } : { rotate: 0 }}
              whileHover={reduced ? undefined : { rotate: 0, y: -3 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="sticker-shadow flex flex-col justify-between rounded-2xl border border-mint/40 bg-gradient-to-br from-emerald-50 via-white to-mint/15 p-5 dark:border-mint/35 dark:from-emerald-950/45 dark:via-obsidian-elevated dark:to-mint/10"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block rounded-full bg-mint/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-800 dark:text-mint">
                  Nebula · Core Scale
                </span>
                <NebulaEmblem className="h-6 w-6" />
              </div>
              <div className="mt-3 font-script text-3xl font-bold text-ink dark:text-chalk">
                100k+ DAU
              </div>
              <p className="mt-1 font-mono text-[11px] text-black/65 dark:text-white/70">
                Kafka 0-loss · Sub-200ms
              </p>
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
    </div>
  );
}
