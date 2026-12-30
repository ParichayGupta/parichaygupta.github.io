'use client';

import { useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { FiArrowRight } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { TextScatter } from '@/components/TextScatter';
import { SkillConstellation } from '@/components/SkillConstellation';
import { QuoteSection } from '@/components/QuoteSection';
import { MagneticButton } from '@/components/MagneticButton';

/* Deterministic Big Bang starburst sparks spreading out before gathering into the name */
const BIG_BANG_SPARKS = Array.from({ length: 18 }, (_, i) => {
  const angle = (Math.PI * 2 * i) / 18;
  const dist = 68 + ((i * 29) % 72);
  return {
    id: i,
    tx: Math.round(Math.cos(angle) * dist),
    ty: Math.round(Math.sin(angle) * dist),
    size: i % 3 === 0 ? 4 : 2.5,
    color: ['#fbbf24', '#ff6b4a', '#38bdf8', '#ec4899', '#8b7cff'][i % 5],
  };
});

/* Tiny city lights gleaming on Cognizant's busy planet */
const CITY_LIGHTS = [
  { cx: 42, cy: 48, r: 2.2, c: '#fef08a', d: '0s' },
  { cx: 56, cy: 42, r: 2.5, c: '#38bdf8', d: '0.4s' },
  { cx: 68, cy: 56, r: 2.0, c: '#fde047', d: '0.9s' },
  { cx: 48, cy: 66, r: 2.4, c: '#7dd3fc', d: '1.2s' },
  { cx: 62, cy: 70, r: 1.9, c: '#fbbf24', d: '0.6s' },
  { cx: 74, cy: 46, r: 2.1, c: '#fef08a', d: '1.5s' },
  { cx: 36, cy: 60, r: 1.8, c: '#38bdf8', d: '0.2s' },
] as const;

const PROJECT_VISUALS = [
  {
    from: '#ff6b4a',
    via: '#ec4899',
    to: '#5b4bff',
    ring: '#fbbf24',
    driftX: [-16, 12] as [number, number],
  },
  {
    from: '#38bdf8',
    via: '#6366f1',
    to: '#1e1b4b',
    ring: '#34d399',
    driftX: [18, -14] as [number, number],
  },
  {
    from: '#fbbf24',
    via: '#f97316',
    to: '#be185d',
    ring: '#38bdf8',
    driftX: [-12, 16] as [number, number],
  },
] as const;

function StoryRocket({ reduced }: { reduced: boolean }) {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });
  const topPct = useTransform(smooth, [0, 1], ['4%', '92%']);
  const swayX = useTransform(smooth, [0, 0.25, 0.5, 0.75, 1], [0, -14, 10, -12, 0]);
  const tiltDeg = useTransform(smooth, [0, 0.25, 0.5, 0.75, 1], [170, 192, 164, 188, 175]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-20 right-3 bottom-28 z-30 w-10 sm:right-8"
    >
      {/* Subtle dotted flight wake */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] -translate-x-1/2 border-l border-dashed border-black/12 dark:border-white/15" />

      <motion.div
        style={
          reduced
            ? { top: '6%' }
            : { top: topPct, x: swayX, rotate: tiltDeg }
        }
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <svg viewBox="0 0 36 46" className="h-9 w-7 drop-shadow-[0_0_10px_rgba(255,107,74,0.65)]" fill="none">
          <defs>
            <linearGradient id="storyRocketHull" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
            <linearGradient id="storyRocketFlame" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#ff6b4a" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Exhaust Plume */}
          <path d="M14 34 L18 45 L22 34 Z" fill="url(#storyRocketFlame)" />
          {/* Fins */}
          <path d="M10 24 L4 33 L12 31 Z" fill="#ff6b4a" />
          <path d="M26 24 L32 33 L24 31 Z" fill="#38bdf8" />
          {/* Hull */}
          <path
            d="M18 3 C24 11 26 21 24 33 L12 33 C10 21 12 11 18 3 Z"
            fill="url(#storyRocketHull)"
          />
          <circle cx="18" cy="17" r="3.4" fill="#38bdf8" stroke="#0f172a" strokeWidth="1" />
        </svg>
      </motion.div>
    </div>
  );
}

function LaunchPlanetSvg({ reduced }: { reduced: boolean }) {
  return (
    <svg viewBox="0 0 140 140" className="h-32 w-32 sm:h-40 sm:w-40 shrink-0 overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="launchPlanetGrad" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#ff6b4a" />
          <stop offset="100%" stopColor="#7c2d12" />
        </radialGradient>
      </defs>
      <circle cx="70" cy="70" r="42" fill="url(#launchPlanetGrad)" />
      {/* Small launch beacon rising off horizon */}
      <path d="M70 28 L70 10" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
      <circle cx="70" cy="9" r="3" fill="#ffffff" className={reduced ? '' : 'animate-pulse'} />
      <ellipse
        cx="70"
        cy="70"
        rx="62"
        ry="18"
        transform="rotate(-16 70 70)"
        stroke="#fbbf24"
        strokeWidth="1.6"
        strokeOpacity="0.65"
        strokeDasharray="4 4"
      />
    </svg>
  );
}

function BusyCityPlanetSvg({ reduced }: { reduced: boolean }) {
  return (
    <svg viewBox="0 0 160 160" className="h-36 w-36 sm:h-44 sm:w-44 shrink-0 overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="busyPlanetGrad" cx="35%" cy="35%" r="68%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="48%" stopColor="#3730a3" />
          <stop offset="100%" stopColor="#09071a" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="80" r="48" fill="url(#busyPlanetGrad)" />
      {/* City lights swarming across the hemisphere */}
      {CITY_LIGHTS.map((pt, idx) => (
        <circle
          key={idx}
          cx={pt.cx + 22}
          cy={pt.cy + 20}
          r={pt.r}
          fill={pt.c}
          style={reduced ? undefined : { animationDelay: pt.d }}
          className={reduced ? '' : 'kpi-twinkle'}
        />
      ))}
      <ellipse
        cx="80"
        cy="80"
        rx="68"
        ry="20"
        transform="rotate(14 80 80)"
        stroke="#38bdf8"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <circle cx="144" cy="96" r="4" fill="#fef08a" />
      <circle cx="18" cy="64" r="3.2" fill="#34d399" />
    </svg>
  );
}

function ShieldedPlanetSvg() {
  return (
    <svg viewBox="0 0 160 160" className="h-36 w-36 sm:h-44 sm:w-44 shrink-0 overflow-visible" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="shieldPlanetGrad" cx="36%" cy="34%" r="66%">
          <stop offset="0%" stopColor="#a7f3d0" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#064e3b" />
        </radialGradient>
      </defs>
      {/* Protective Shield Polygon */}
      <polygon
        points="80,14 134,42 134,114 80,146 26,114 26,42"
        stroke="#38bdf8"
        strokeWidth="2"
        strokeOpacity="0.7"
        fill="#38bdf8"
        fillOpacity="0.08"
      />
      <polygon
        points="80,22 126,47 126,109 80,138 34,109 34,47"
        stroke="#fbbf24"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        strokeOpacity="0.65"
      />
      <circle cx="80" cy="80" r="40" fill="url(#shieldPlanetGrad)" />
    </svg>
  );
}

function RadioBeaconSvg({ reduced }: { reduced: boolean }) {
  return (
    <svg viewBox="0 0 140 140" className="h-32 w-32 sm:h-36 sm:w-36 shrink-0 overflow-visible" fill="none" aria-hidden="true">
      <circle
        cx="70"
        cy="42"
        r="18"
        stroke="#38bdf8"
        strokeWidth="1.6"
        strokeOpacity="0.65"
        className={reduced ? '' : 'animate-star-pulse-a'}
      />
      <circle
        cx="70"
        cy="42"
        r="18"
        stroke="#ec4899"
        strokeWidth="1.4"
        strokeOpacity="0.55"
        className={reduced ? '' : 'animate-star-pulse-b'}
      />
      <circle cx="70" cy="42" r="6" fill="#fbbf24" />
      <path d="M52 108 L70 50 L88 108" stroke="#8b7cff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M58 92 H82" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HomeClient() {
  const reduced = Boolean(useReducedMotion());
  const featuredProjects = PROFILE.projects.filter((p) => p.featured).slice(0, 3);

  const projectsGroupRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: projScroll } = useScroll({
    target: projectsGroupRef,
    offset: ['start end', 'end start'],
  });
  const driftLeft = useTransform(projScroll, [0, 1], [-14, 14]);
  const driftRight = useTransform(projScroll, [0, 1], [14, -14]);

  return (
    <div className="bg-notebook-grid relative overflow-x-clip">
      {/* Sole Progress Marker: Rocket flying along continuous universe */}
      <StoryRocket reduced={reduced} />

      <div className="mx-auto max-w-[1100px] space-y-14 px-4 pt-12 pb-28 sm:space-y-24 sm:px-6 sm:pt-16 sm:pb-32">
        {/* Scene 1 · Big Bang -> Name */}
        <section
          aria-label="Introduction"
          className="relative flex min-h-[72vh] flex-col items-center justify-center text-center"
        >
          {/* Big Bang initial spark burst behind name */}
          {!reduced && (
            <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                initial={{ scale: 0.2, opacity: 1 }}
                animate={{ scale: 2.8, opacity: 0 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(251,191,36,0.55)_40%,transparent_75%)]"
              />
              {BIG_BANG_SPARKS.map((sp) => (
                <motion.span
                  key={sp.id}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1.4 }}
                  animate={{ x: sp.tx, y: sp.ty, opacity: 0, scale: 0.4 }}
                  transition={{ duration: 1.05, ease: 'easeOut' }}
                  style={{
                    width: `${sp.size}px`,
                    height: `${sp.size}px`,
                    backgroundColor: sp.color,
                  }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                />
              ))}
            </div>
          )}

          <h1 className="relative z-20 font-script text-[clamp(3.5rem,12vw,11rem)] leading-[1.12] font-extrabold tracking-tight">
            <TextScatter text={PROFILE.name} />
          </h1>

          <div className="space-text-scrim mt-4 px-6 py-3">
            <p className="mx-auto max-w-[46ch] text-base leading-relaxed font-medium text-ink sm:text-xl dark:text-chalk">
              Full Stack Engineer, <span className="font-bold text-coral dark:text-sunny">6 years</span>. I build apps that stay fast when lots of people use them.
            </p>
          </div>
        </section>

        {/* Scene 2 · Small Launch Planet (College in Indore) */}
        <section
          aria-label="College in Indore"
          className="flex flex-col items-center gap-8 md:flex-row md:justify-between"
        >
          <motion.div
            style={reduced ? undefined : { x: driftLeft }}
            className="will-change-transform"
          >
            <LaunchPlanetSvg reduced={reduced} />
          </motion.div>
          <div className="space-text-scrim max-w-[44ch] px-4 py-3 text-center md:text-left">
            <div className="bg-gradient-to-r from-coral via-sunny to-berry bg-clip-text font-serif text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
              2016–2020
            </div>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
              College in Indore, 2016–2020.
            </h2>
            <p className="mt-2 text-base leading-relaxed text-black/70 dark:text-white/70">
              {PROFILE.education.degree} at {PROFILE.education.institution}.
            </p>
          </div>
        </section>

        {/* Scene 3 · Busy Planet Swarming With Lights (Cognizant) */}
        <section
          aria-label="Cognizant"
          className="flex flex-col-reverse items-center gap-8 md:flex-row md:justify-between"
        >
          <div className="space-text-scrim max-w-[46ch] px-4 py-3 text-center md:text-left">
            <div className="bg-gradient-to-r from-sky via-accent to-berry bg-clip-text font-serif text-5xl font-bold tracking-tight text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.28)] sm:text-6xl">
              100k+
            </div>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
              Cognizant, 2020–2024: apps for 100k+ people a day.
            </h2>
          </div>
          <motion.div
            style={reduced ? undefined : { x: driftRight }}
            className="will-change-transform"
          >
            <BusyCityPlanetSvg reduced={reduced} />
          </motion.div>
        </section>

        {/* Scene 4 · Shielded Planet (KPMG) */}
        <section
          aria-label="KPMG"
          className="flex flex-col items-center gap-8 md:flex-row md:justify-between"
        >
          <motion.div
            style={reduced ? undefined : { x: driftLeft }}
            className="will-change-transform"
          >
            <ShieldedPlanetSvg />
          </motion.div>
          <div className="space-text-scrim max-w-[46ch] px-4 py-3 text-center md:text-left">
            <div className="bg-gradient-to-r from-mint via-sky to-sunny bg-clip-text font-serif text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
              2024–now
            </div>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
              KPMG, 2024–now: faster reports, safer systems.
            </h2>
          </div>
        </section>

        {/* Scene 5 · Rocket enters the Skill Constellation */}
        <section aria-label="Skills" className="text-center">
          <div className="space-text-scrim mx-auto max-w-[46ch] px-4 py-3">
            <div className="bg-gradient-to-r from-sunny via-coral to-sky bg-clip-text font-serif text-5xl font-bold tracking-tight text-transparent drop-shadow-[0_0_20px_rgba(251,191,36,0.28)] sm:text-6xl">
              480+
            </div>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
              480+ coding puzzles solved.
            </h2>
            <div className="mt-4">
              <Link
                href="/skills"
                className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:text-coral dark:text-sky dark:decoration-sky/40 dark:hover:text-sunny"
              >
                <span>All skills</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <SkillConstellation />
        </section>

        {/* Scene 6 · Three Project Planets Fly Past (No cards/boxes; tap to open) */}
        <section ref={projectsGroupRef} aria-label="Featured projects" className="space-y-12 sm:space-y-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
              Three projects
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:text-coral dark:text-sky dark:decoration-sky/40 dark:hover:text-sunny"
            >
              <span>All projects</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-12 sm:space-y-16">
            {featuredProjects.map((project, idx) => {
              const vis = PROJECT_VISUALS[idx % PROJECT_VISUALS.length];
              const isReversed = idx % 2 === 1;
              return (
                <motion.div
                  key={project.id}
                  style={reduced ? undefined : { x: isReversed ? driftRight : driftLeft }}
                  className="will-change-transform"
                >
                  <Link
                    href={`/projects?open=${project.id}`}
                    className={`group flex flex-col items-center gap-6 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:flex-row sm:gap-10 ${
                      isReversed ? 'sm:flex-row-reverse sm:text-right' : 'sm:text-left'
                    }`}
                  >
                    {/* Glowing Exoplanet Visual */}
                    <span className="relative flex h-24 w-24 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110 sm:h-28 sm:w-28">
                      <span
                        aria-hidden="true"
                        style={{
                          background: `radial-gradient(circle at 35% 35%, ${vis.from}, ${vis.via} 55%, ${vis.to})`,
                        }}
                        className="h-16 w-16 rounded-full shadow-[0_0_28px_rgba(91,75,255,0.35)] sm:h-20 sm:w-20"
                      />
                      <svg viewBox="0 0 120 50" aria-hidden="true" className="pointer-events-none absolute w-28 sm:w-32">
                        <ellipse
                          cx="60"
                          cy="25"
                          rx="54"
                          ry="14"
                          transform="rotate(-16 60 25)"
                          fill="none"
                          stroke={vis.ring}
                          strokeWidth="1.6"
                          strokeOpacity="0.7"
                        />
                      </svg>
                    </span>

                    <div className="space-text-scrim max-w-[52ch] px-3 py-2 text-center sm:text-inherit">
                      <h3 className="font-serif text-2xl tracking-tight text-ink transition-colors group-hover:text-accent sm:text-3xl dark:text-chalk dark:group-hover:text-sky">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-black/70 sm:text-base dark:text-white/75">
                        {project.summary}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Scene 7 · Radio Beacon -> Contact */}
        <section
          aria-label="Contact beacon"
          className="flex flex-col items-center justify-center gap-6 py-8 text-center"
        >
          <RadioBeaconSvg reduced={reduced} />
          <div className="space-text-scrim max-w-[42ch] px-4 py-2">
            <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl dark:text-chalk">
              Say hello
            </h2>
            <p className="mt-2 text-base text-black/70 dark:text-white/75">
              Have a role, project, or problem worth solving?
            </p>
            <div className="mt-5">
              <MagneticButton
                as={Link}
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral via-berry to-accent px-7 py-3 text-sm font-semibold text-white shadow-md hover:opacity-95"
              >
                <span>Contact</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>
        </section>

        {/* Scene 8 · Drifting Cosmic Quote */}
        <QuoteSection className="pt-4 pb-8" />
      </div>
    </div>
  );
}
