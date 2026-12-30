'use client';

import { useEffect, useState, type ComponentType } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { FiRefreshCw, FiArrowUpRight, FiCompass } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { CosmicBarLoader } from '@/components/SpaceWarpBars';
import {
  SunEmblem,
  PlanetEmblem,
  NebulaEmblem,
  StarEmblem,
  BlackHoleEmblem,
  MagnetosphereEmblem,
} from '@/components/GalaxyEmblems';

const GLYPH_SET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦◈⋆·/+:~░*';

interface WallDestination {
  id: string;
  label: string;
  href: string;
  sector: string;
  description: string;
  gradient: string;
  borderGlow: string;
  emblem: 'sun' | 'planet' | 'nebula' | 'star' | 'blackhole' | 'shield';
}

const DESTINATIONS: WallDestination[] = [
  {
    id: 'home',
    label: 'Home · Solar Launchpad',
    href: '/',
    sector: 'sector://home-desk',
    description: `${PROFILE.name}, KPMG Solar Core role, and interactive Liquid Star Constellation.`,
    gradient: 'from-sunny via-coral to-berry',
    borderGlow: 'border-coral/55 shadow-[0_0_20px_rgba(255,107,74,0.35)]',
    emblem: 'sun',
  },
  {
    id: 'skills',
    label: 'Skills · Periodic Table',
    href: '/skills',
    sector: 'sector://periodic-nebula',
    description: '30 verified skills mapped into Solar Cores, Nebulae, Databases, and Orbital Tools.',
    gradient: 'from-sky via-accent to-purple-600',
    borderGlow: 'border-sky/55 shadow-[0_0_20px_rgba(56,189,248,0.35)]',
    emblem: 'nebula',
  },
  {
    id: 'experience',
    label: 'Experience · Orbit Log',
    href: '/experience',
    sector: 'sector://commit-orbit',
    description: `${PROFILE.yearsExperience} years across KPMG Assurance & Consulting and Cognizant.`,
    gradient: 'from-mint via-sky to-accent',
    borderGlow: 'border-mint/55 shadow-[0_0_20px_rgba(16,185,129,0.35)]',
    emblem: 'planet',
  },
  {
    id: 'projects',
    label: 'Projects · Case Studies',
    href: '/projects',
    sector: 'sector://architecture-bay',
    description: 'Case studies & animated architectures spanning Spring Boot, Kafka, Redis & React.',
    gradient: 'from-berry via-coral to-sunny',
    borderGlow: 'border-berry/55 shadow-[0_0_20px_rgba(236,72,153,0.35)]',
    emblem: 'shield',
  },
  {
    id: 'about',
    label: 'About · Story Chapters',
    href: '/about',
    sector: 'sector://captain-log',
    description: 'Scroll-story chapters from BTech in Indore to distributed Java & 599-day Scaler streak.',
    gradient: 'from-accent via-berry to-sky',
    borderGlow: 'border-accent/55 shadow-[0_0_20px_rgba(91,75,255,0.35)]',
    emblem: 'star',
  },
  {
    id: 'contact',
    label: 'Contact · Subspace Relay',
    href: '/contact',
    sector: 'sector://subspace-relay',
    description: `Connect via LinkedIn, GitHub, Instagram, or email (${PROFILE.links.email}).`,
    gradient: 'from-coral via-sunny to-mint',
    borderGlow: 'border-sunny/60 shadow-[0_0_20px_rgba(251,191,36,0.35)]',
    emblem: 'blackhole',
  },
];

type Segment =
  | { type: 'noise'; text: string }
  | {
      type: 'link';
      label: string;
      href: string;
      destId: string;
      gradient: string;
      isPrimary?: boolean;
    };

const WALL_ROWS: Segment[][] = [
  [
    { type: 'noise', text: '0xA9F·◈·COSMOS//' },
    { type: 'link', label: 'PARICHAY GUPTA', href: '/', destId: 'home', gradient: 'from-coral via-berry to-accent' },
    { type: 'noise', text: '·✦·SOLAR_CORE·6_YRS·░·' },
    { type: 'link', label: 'HOME', href: '/', destId: 'home', gradient: 'from-sunny via-coral to-berry', isPrimary: true },
    { type: 'noise', text: '·⋆·SECTOR_01//' },
  ],
  [
    { type: 'noise', text: 'JAVA_21//NEBULA·◈·' },
    { type: 'link', label: 'SKILLS', href: '/skills', destId: 'skills', gradient: 'from-sky via-accent to-purple-600', isPrimary: true },
    { type: 'noise', text: '·✦·PERIODIC_ELEMENTS·' },
    { type: 'link', label: 'SPRING BOOT · JAVA 17', href: '/skills', destId: 'skills', gradient: 'from-accent to-sky' },
    { type: 'noise', text: '·01·░·30_NODES·⋆' },
  ],
  [
    { type: 'noise', text: 'HEAD->MAIN//KPMG_SOLAR·' },
    { type: 'link', label: 'KPMG CONSULTANT', href: '/experience', destId: 'experience', gradient: 'from-sunny via-coral to-berry' },
    { type: 'noise', text: '·◈·VAULT_100%·SSO>90%·✦·' },
    { type: 'link', label: 'EXPERIENCE', href: '/experience', destId: 'experience', gradient: 'from-mint via-sky to-accent', isPrimary: true },
    { type: 'noise', text: '·GIT_ORBIT//' },
  ],
  [
    { type: 'noise', text: 'COGNIZANT·100K+DAU·⋆·' },
    { type: 'link', label: 'APACHE KAFKA · REDIS', href: '/projects?open=event-driven-core-platform', destId: 'projects', gradient: 'from-sky to-mint' },
    { type: 'noise', text: '·ZERO_LOSS·<200MS·✦·' },
    { type: 'link', label: 'PROJECTS', href: '/projects', destId: 'projects', gradient: 'from-berry via-coral to-sunny', isPrimary: true },
    { type: 'noise', text: '·◈·ARCHITECTURES' },
  ],
  [
    { type: 'noise', text: 'INDORE_BTECH//✦·STORY·' },
    { type: 'link', label: 'ABOUT', href: '/about', destId: 'about', gradient: 'from-accent via-berry to-sky', isPrimary: true },
    { type: 'noise', text: '·░·599-DAY_SCALER_PULSAR·' },
    { type: 'link', label: '480+ DSA SOLVED', href: '/about', destId: 'about', gradient: 'from-sunny to-coral' },
    { type: 'noise', text: '·CHAPTERS·01..04·⋆' },
  ],
  [
    { type: 'noise', text: 'SUBSPACE_TX//RELAY·◈·' },
    { type: 'link', label: 'GITHUB & LINKEDIN', href: '/contact', destId: 'contact', gradient: 'from-sky to-accent' },
    { type: 'noise', text: '·✦·API_MAIL_DISPATCH·' },
    { type: 'link', label: 'CONTACT', href: '/contact', destId: 'contact', gradient: 'from-coral via-sunny to-mint', isPrimary: true },
    { type: 'noise', text: '·BEACON_LIVE·⋆' },
  ],
  [
    { type: 'noise', text: 'LLD/HLD·CONCURRENCY·░·' },
    { type: 'link', label: 'REACT + TYPESCRIPT', href: '/skills', destId: 'skills', gradient: 'from-berry to-accent' },
    { type: 'noise', text: '·DOCKER·K8S·◈·' },
    { type: 'link', label: 'AWS DISTRIBUTED CLOUD', href: '/projects', destId: 'projects', gradient: 'from-mint to-sky' },
    { type: 'noise', text: '·80%+_JUNIT5·✦' },
  ],
];

function createSeededNoise(seed: number, length: number): string {
  let s = (seed + 1337) % 2147483647;
  let out = '';
  for (let i = 0; i < length; i++) {
    s = (s * 16807) % 2147483647;
    out += GLYPH_SET[s % GLYPH_SET.length];
  }
  return out;
}

function scrambleWord(word: string, seed: number): string {
  let s = (seed + 7919) % 2147483647;
  let out = '';
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    if (ch === ' ' || ch === '·') {
      out += ch;
      continue;
    }
    s = (s * 16807) % 2147483647;
    out += GLYPH_SET[s % GLYPH_SET.length];
  }
  return out;
}

const EMBLEM_COMPONENTS: Record<WallDestination['emblem'], ComponentType<{ className?: string }>> = {
  sun: SunEmblem,
  planet: PlanetEmblem,
  nebula: NebulaEmblem,
  star: StarEmblem,
  blackhole: BlackHoleEmblem,
  shield: MagnetosphereEmblem,
};

/**
 * Full-screen kinetic Typographic Wall inspired by React Bits Pro:
 * Scrambling cosmic glyphs decode line-by-line into clickable highlighted
 * links connecting to every route across the galaxy portfolio.
 */
export function ExploreClient() {
  const reduced = useReducedMotion();
  const [decodeEpoch, setDecodeEpoch] = useState(0);
  const [tick, setTick] = useState(reduced ? 99 : 0);
  const [ambientStep, setAmbientStep] = useState(0);
  const [hoveredDestId, setHoveredDestId] = useState<string>('home');

  useEffect(() => {
    if (reduced) {
      setTick(99);
      return;
    }
    setTick(0);
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setTick(current);
      if (current >= 22) {
        clearInterval(interval);
      }
    }, 55);
    return () => clearInterval(interval);
  }, [decodeEpoch, reduced]);

  useEffect(() => {
    if (reduced) return;
    const drift = setInterval(() => {
      setAmbientStep((s) => (s + 1) % 1000);
    }, 280);
    return () => clearInterval(drift);
  }, [reduced]);

  const activeDest = DESTINATIONS.find((d) => d.id === hoveredDestId) || DESTINATIONS[0];
  const ActiveEmblem = EMBLEM_COMPONENTS[activeDest.emblem];
  const isDecoding = !reduced && tick < 20;

  return (
    <div className="bg-notebook-grid">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Top Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-berry dark:text-sky">
              <FiCompass className="h-3.5 w-3.5 text-coral dark:text-sunny" />
              <span>* Galaxy Typographic Wall · Interactive Navigator</span>
            </p>
            <h1 className="mt-2 font-script text-5xl font-bold tracking-tight text-ink sm:text-6xl dark:text-chalk">
              Universe Typographic Wall
            </h1>
            <p className="mt-2 max-w-2xl font-mono text-xs leading-relaxed text-black/65 sm:text-sm dark:text-white/65">
              Click any highlighted decoded element embedded in the cosmic glyph wall to warp
              directly to any page across the portfolio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isDecoding && (
              <div className="rounded-2xl border border-sky/35 bg-white/85 px-3 py-1.5 backdrop-blur-xs dark:bg-obsidian-elevated/85">
                <CosmicBarLoader size="sm" label="Decoding starlight stream..." />
              </div>
            )}
            <button
              type="button"
              onClick={() => setDecodeEpoch((e) => e + 1)}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/90 px-4 py-2 font-mono text-xs font-semibold text-ink shadow-xs transition-all hover:-translate-y-0.5 hover:border-coral dark:border-white/15 dark:bg-obsidian-elevated/90 dark:text-chalk dark:hover:border-sky"
            >
              <FiRefreshCw className={`h-3.5 w-3.5 ${isDecoding ? 'animate-spin text-coral' : ''}`} />
              Re-Decode Wall
            </button>
          </div>
        </div>

        {/* Typographic Wall Container */}
        <motion.section
          aria-label="Typographic Wall navigation matrix"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="sticker-shadow relative mt-8 overflow-hidden rounded-3xl border border-black/12 bg-white/82 p-5 backdrop-blur-md sm:p-8 dark:border-white/15 dark:bg-obsidian-elevated/84"
        >
          {/* Spectrum Accent Line */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-coral via-sunny via-mint via-sky to-berry"
          />

          <div className="space-y-3.5 pt-2 font-mono text-xs sm:space-y-4 sm:text-sm md:text-base">
            {WALL_ROWS.map((row, rowIdx) => {
              const rowUnlockTick = (rowIdx + 1) * 2;
              const rowDecoded = reduced || tick >= rowUnlockTick;

              return (
                <div
                  key={rowIdx}
                  className="flex flex-wrap items-center gap-x-2 gap-y-2 leading-relaxed tracking-wider break-all sm:break-normal"
                >
                  {row.map((seg, segIdx) => {
                    if (seg.type === 'noise') {
                      const noiseSeed =
                        rowIdx * 97 + segIdx * 31 + (ambientStep % 5 === rowIdx % 5 ? ambientStep : 0);
                      const glyphStr =
                        reduced
                          ? seg.text
                          : isDecoding && tick < rowUnlockTick
                            ? createSeededNoise(rowIdx * 101 + segIdx * 19 + tick * 7, seg.text.length)
                            : seg.text
                                .split('')
                                .map((ch, charIdx) =>
                                  charIdx % 5 === (ambientStep + rowIdx) % 5 && ch !== '·' && ch !== '/'
                                    ? GLYPH_SET[(noiseSeed + charIdx * 13) % GLYPH_SET.length]
                                    : ch
                                )
                                .join('');

                      return (
                        <span
                          key={segIdx}
                          aria-hidden="true"
                          className="select-none text-[11px] text-black/28 sm:text-xs dark:text-white/22"
                        >
                          {glyphStr}
                        </span>
                      );
                    }

                    const displayText = rowDecoded
                      ? seg.label
                      : scrambleWord(seg.label, tick * 17 + rowIdx * 23 + segIdx);
                    const isActiveDest = hoveredDestId === seg.destId;

                    return (
                      <Link
                        key={segIdx}
                        href={seg.href}
                        onMouseEnter={() => setHoveredDestId(seg.destId)}
                        onFocus={() => setHoveredDestId(seg.destId)}
                        aria-label={seg.label}
                        className={`group relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono font-bold tracking-wider transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          seg.isPrimary
                            ? `bg-gradient-to-r ${seg.gradient} text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md`
                            : `border bg-white/95 text-ink hover:-translate-y-0.5 dark:bg-obsidian/90 dark:text-chalk ${
                                isActiveDest
                                  ? 'border-coral/60 shadow-sm dark:border-sky/60'
                                  : 'border-black/12 dark:border-white/15'
                              }`
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            seg.isPrimary
                              ? 'bg-white shadow-[0_0_6px_#ffffff]'
                              : `bg-gradient-to-r ${seg.gradient}`
                          }`}
                        />
                        <span>{displayText}</span>
                        <FiArrowUpRight className="h-3 w-3 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Live Sector Telemetry Dock + Quick Access All-Pages Grid */}
        <section className="mt-8 grid gap-4 md:grid-cols-12">
          <div
            className={`sticker-shadow flex flex-col justify-between rounded-3xl border bg-white/92 p-6 backdrop-blur-md transition-all md:col-span-5 dark:bg-obsidian-elevated/92 ${activeDest.borderGlow}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-coral dark:text-sunny">
                  {activeDest.sector}
                </span>
                <ActiveEmblem className="h-7 w-7 shrink-0" />
              </div>
              <h2 className="mt-2 font-serif text-3xl text-ink dark:text-chalk">
                {activeDest.label}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-black/70 dark:text-white/70">
                {activeDest.description}
              </p>
            </div>

            <div className="mt-5">
              <Link
                href={activeDest.href}
                className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${activeDest.gradient} px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95`}
              >
                <span>{activeDest.label.split(' · ')[0]}</span>
                <span className="text-[10px] opacity-80">· {activeDest.label.split(' · ')[1]}</span>
                <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:col-span-7 lg:grid-cols-3">
            {DESTINATIONS.map((dest) => {
              const Icon = EMBLEM_COMPONENTS[dest.emblem];
              const isCurrent = dest.id === hoveredDestId;
              const [pageName, subtitle] = dest.label.split(' · ');
              return (
                <Link
                  key={dest.id}
                  href={dest.href}
                  onMouseEnter={() => setHoveredDestId(dest.id)}
                  onFocus={() => setHoveredDestId(dest.id)}
                  className={`sticker-shadow group flex flex-col justify-between rounded-2xl border p-4 transition-all hover:-translate-y-0.5 ${
                    isCurrent
                      ? 'border-coral/55 bg-white dark:border-sky/55 dark:bg-obsidian-elevated'
                      : 'border-black/10 bg-white/85 dark:border-white/12 dark:bg-obsidian-elevated/85'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Icon className="h-5 w-5 shrink-0" />
                    <FiArrowUpRight className="h-3.5 w-3.5 text-black/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-white/40" />
                  </div>
                  <div className="mt-3">
                    <div className="font-mono text-xs font-bold text-ink dark:text-chalk">
                      {pageName}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-black/55 dark:text-white/55">
                      {subtitle}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
