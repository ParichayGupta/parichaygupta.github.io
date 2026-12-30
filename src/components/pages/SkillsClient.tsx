'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { IconType } from 'react-icons';
import {
  FiArrowUpRight,
  FiLayers,
  FiBriefcase,
  FiShare2,
  FiGrid,
  FiBox,
  FiDatabase,
  FiZap,
} from 'react-icons/fi';
import { FaJava, FaAws, FaGitAlt } from 'react-icons/fa6';
import {
  SiSpringboot,
  SiReact,
  SiTypescript,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiApachekafka,
  SiDocker,
  SiKubernetes,
  SiSpringsecurity,
  SiJsonwebtokens,
  SiGithubactions,
  SiJunit5,
  SiPostman,
  SiGnubash,
  SiGithubcopilot,
} from 'react-icons/si';
import { TbSql, TbTopologyStar3, TbArrowsSplit2, TbApi, TbBinaryTree2 } from 'react-icons/tb';
import { PROFILE, type SkillCategoryId, type SkillElement } from '@/data/profile';
import { CosmicBarLoader } from '@/components/SpaceWarpBars';
import { NextStopCard } from '@/components/NextStopCard';
import { TrajectoryRail, type TrajectorySection } from '@/components/TrajectoryRail';

const SKILLS_TRAJECTORY: readonly TrajectorySection[] = [
  { id: 'skills-overview', label: 'Overview' },
  { id: 'periodic-table', label: 'Elements' },
  { id: 'next-stop', label: 'Next Stop' },
];
import {
  SunEmblem,
  PlanetEmblem,
  NebulaEmblem,
  StarEmblem,
  MagnetosphereEmblem,
} from '@/components/GalaxyEmblems';

type ElementCategory = NonNullable<SkillElement['category']>;

const SKILL_ICONS: Record<string, IconType> = {
  Jv: FaJava,
  Sb: SiSpringboot,
  Rc: SiReact,
  Ts: SiTypescript,
  Sq: TbSql,
  Ms: TbTopologyStar3,
  Sd: FiLayers,
  Cc: TbArrowsSplit2,
  Ds: FiShare2,
  Ra: TbApi,
  Dp: FiGrid,
  Oo: FiBox,
  Da: TbBinaryTree2,
  My: SiMysql,
  Mg: SiMongodb,
  Dy: FiDatabase,
  Rd: SiRedis,
  Dc: FiZap,
  Kf: SiApachekafka,
  Aw: FaAws,
  Dk: SiDocker,
  K8: SiKubernetes,
  Sc: SiSpringsecurity,
  Jw: SiJsonwebtokens,
  Gt: FaGitAlt,
  Ci: SiGithubactions,
  Ju: SiJunit5,
  Pm: SiPostman,
  Sh: SiGnubash,
  Ai: SiGithubcopilot,
};

const CATEGORY_STYLES: Record<ElementCategory, string> = {
  languages:
    'border-accent/40 bg-gradient-to-br from-accent/15 to-sky/10 text-indigo-800 dark:text-indigo-200',
  architecture:
    'border-berry/40 bg-gradient-to-br from-berry/15 to-accent/10 text-pink-800 dark:text-pink-200',
  databases:
    'border-mint/45 bg-gradient-to-br from-mint/18 to-sunny/10 text-emerald-800 dark:text-emerald-200',
  cloud:
    'border-sky/45 bg-gradient-to-br from-sky/20 to-accent/10 text-sky-800 dark:text-sky-200',
  tooling:
    'border-coral/45 bg-gradient-to-br from-coral/18 to-sunny/15 text-orange-800 dark:text-amber-200',
};

const ACTIVE_GRADIENTS: Record<ElementCategory, string> = {
  languages: 'from-accent to-sky',
  architecture: 'from-berry to-accent',
  databases: 'from-mint to-sky',
  cloud: 'from-sky to-accent',
  tooling: 'from-coral to-sunny',
};

const CATEGORY_REALM: Record<ElementCategory, string> = {
  languages: 'Solar Fusion Cores',
  architecture: 'Binary Gravity Systems',
  databases: 'Planetary Data Cores',
  cloud: 'Nebula & Event Cloud',
  tooling: 'Orbital Shields & AI',
};

function renderCategoryEmblem(cat: ElementCategory) {
  switch (cat) {
    case 'languages':
      return <SunEmblem className="h-4 w-4" />;
    case 'architecture':
      return <StarEmblem className="h-4 w-4" color="#ec4899" />;
    case 'databases':
      return <PlanetEmblem className="h-4 w-4" from="#10b981" to="#38bdf8" ringColor="#fbbf24" />;
    case 'cloud':
      return <NebulaEmblem className="h-4 w-4" />;
    default:
      return <MagnetosphereEmblem className="h-4 w-4" />;
  }
}

function fallbackSymbol(skill: SkillElement): string {
  return skill.symbol || skill.name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2) || 'Sk';
}

export function SkillsClient() {
  const [category, setCategory] = useState<SkillCategoryId>('all');
  const [selectedSymbol, setSelectedSymbol] = useState<string>(
    fallbackSymbol(PROFILE.skills[0])
  );
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    setScanning(true);
    const t = setTimeout(() => setScanning(false), 360);
    return () => clearTimeout(t);
  }, [category, selectedSymbol]);

  const visibleElements = useMemo(() => {
    if (category === 'all') return PROFILE.skills;
    return PROFILE.skills.filter((el) => (el.category || 'architecture') === category);
  }, [category]);

  const activeElement: SkillElement =
    PROFILE.skills.find((el) => fallbackSymbol(el) === selectedSymbol) ||
    visibleElements[0] ||
    PROFILE.skills[0];

  const activeSymbol = fallbackSymbol(activeElement);
  const activeCategory = activeElement.category || 'architecture';
  const activeNumber =
    activeElement.number ?? PROFILE.skills.indexOf(activeElement) + 1;
  const linkedJobs = PROFILE.experience.filter((job) =>
    (activeElement.experienceIds || []).includes(job.id)
  );
  const linkedProjects = PROFILE.projects.filter((proj) =>
    (activeElement.projectIds || []).includes(proj.id)
  );

  const activeGradient = ACTIVE_GRADIENTS[activeCategory] || 'from-coral to-accent';
  const ActiveIcon = SKILL_ICONS[activeSymbol] || FiBox;

  return (
    <div className="bg-notebook-grid">
      <TrajectoryRail sections={SKILLS_TRAJECTORY} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div id="skills-overview" className="scroll-mt-16">
          <p className="font-mono text-xs uppercase tracking-widest text-coral dark:text-sunny">
            * Galaxy Periodic Table of Engineering Elements
          </p>
          <h1 className="mt-2 font-script text-5xl font-bold tracking-tight text-ink sm:text-6xl dark:text-chalk">
            Cosmic Skills &amp; Stack Elements
          </h1>
          <p className="mt-3 max-w-2xl font-mono text-xs leading-relaxed text-black/65 sm:text-sm dark:text-white/65">
            Each element is forged from verified skills on Parichay Gupta&apos;s resume—grouped into
            solar cores, planetary databases, nebulae, and orbital tools. Tap any element to inspect
            its orbit.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {PROFILE.skillCategories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active
                    ? 'border-transparent bg-gradient-to-r from-coral via-berry to-accent text-white shadow-sm'
                    : 'border-black/12 bg-white text-black/75 hover:border-coral/50 dark:border-white/12 dark:bg-obsidian-elevated dark:text-white/75'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div id="periodic-table" className="scroll-mt-16 mt-8 grid items-start gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-6 lg:col-span-8">
            {visibleElements.map((el, idx) => {
              const elSym = fallbackSymbol(el);
              const elCat = el.category || 'architecture';
              const elNum = el.number ?? idx + 1;
              const usageCount =
                (el.experienceIds?.length || 0) + (el.projectIds?.length || 0);
              const isSelected = activeSymbol === elSym;
              const catClass = CATEGORY_STYLES[elCat] || '';
              const grad = ACTIVE_GRADIENTS[elCat] || 'from-coral to-accent';
              const Icon = SKILL_ICONS[elSym] || FiBox;
              return (
                <button
                  key={el.id}
                  type="button"
                  onClick={() => setSelectedSymbol(elSym)}
                  aria-pressed={isSelected}
                  className={`group relative flex aspect-square flex-col justify-between rounded-2xl border p-2.5 text-left transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? `border-transparent bg-gradient-to-br ${grad} text-white shadow-lg`
                      : `${catClass} hover:shadow-md`
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] opacity-80">
                    <span>{String(elNum).padStart(2, '0')}</span>
                    <span>{usageCount}x</span>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-xl font-bold tracking-tight sm:text-2xl">
                      {elSym}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px] ${
                        isSelected
                          ? 'text-white/95'
                          : 'opacity-85 transition-transform duration-150 group-hover:scale-110'
                      }`}
                    />
                  </div>
                  <div className="line-clamp-2 text-[11px] leading-tight font-semibold">
                    {el.name}
                  </div>
                </button>
              );
            })}
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="sticker-shadow rounded-3xl border border-black/12 bg-white p-6 dark:border-white/15 dark:bg-obsidian-elevated">
              {scanning && (
                <div className="mb-3 rounded-2xl border border-sky/30 bg-sky/10 px-3 py-1.5">
                  <CosmicBarLoader size="sm" label="Scanning element orbit..." />
                </div>
              )}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-coral dark:text-sunny">
                    {renderCategoryEmblem(activeCategory)}
                    <span>
                      Element #{String(activeNumber).padStart(2, '0')} ·{' '}
                      {CATEGORY_REALM[activeCategory]}
                    </span>
                  </span>
                  <h2 className="mt-1 text-2xl font-bold text-ink dark:text-chalk">
                    {activeElement.name}
                  </h2>
                </div>
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="animate-cosmic-orbit absolute inset-0 rounded-full border border-dashed border-sky/50"
                  />
                  <div
                    className={`flex h-13 w-13 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${activeGradient} text-white shadow-sm`}
                  >
                    <ActiveIcon aria-hidden="true" className="h-5 w-5" />
                    <span className="mt-0.5 font-mono text-[10px] leading-none font-bold">
                      {activeSymbol}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-black/75 dark:text-white/75">
                {activeElement.note || 'Verified engineering stack skill.'}
              </p>

              <div className="mt-5">
                <h3 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent dark:text-sky">
                  <FiBriefcase className="h-3.5 w-3.5" />
                  Roles Applied
                </h3>
                {linkedJobs.length === 0 ? (
                  <p className="mt-2 font-mono text-xs text-black/50 dark:text-white/50">
                    Listed in resume Technical Skills
                  </p>
                ) : (
                  <div className="mt-2 space-y-2">
                    {linkedJobs.map((job) => (
                      <Link
                        key={job.id}
                        href="/experience"
                        className="flex items-center justify-between rounded-2xl border border-black/8 bg-paper/90 px-3 py-2 text-xs transition-colors hover:border-coral dark:border-white/10 dark:bg-obsidian/70 dark:hover:border-sky"
                      >
                        <div>
                          <div className="font-semibold text-ink dark:text-chalk">
                            {job.role} · {job.company}
                          </div>
                          <div className="font-mono text-[11px] text-black/55 dark:text-white/55">
                            {job.period}
                          </div>
                        </div>
                        <FiArrowUpRight className="h-3.5 w-3.5 shrink-0 text-coral dark:text-sky" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5">
                <h3 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-mint">
                  <FiLayers className="h-3.5 w-3.5" />
                  Projects &amp; Systems
                </h3>
                {linkedProjects.length === 0 ? (
                  <p className="mt-2 font-mono text-xs text-black/50 dark:text-white/50">
                    Core production toolkit skill (no standalone public project named on resume)
                  </p>
                ) : (
                  <div className="mt-2 space-y-2">
                    {linkedProjects.map((proj) => (
                      <Link
                        key={proj.id}
                        href={`/projects?open=${proj.id}`}
                        className="flex items-center justify-between rounded-2xl border border-black/8 bg-paper/90 px-3 py-2 text-xs transition-colors hover:border-mint dark:border-white/10 dark:bg-obsidian/70"
                      >
                        <div>
                          <div className="font-semibold text-ink dark:text-chalk">
                            {proj.title}
                          </div>
                          <div className="font-mono text-[11px] text-black/55 dark:text-white/55">
                            {proj.subtitle}
                          </div>
                        </div>
                        <FiArrowUpRight className="h-3.5 w-3.5 shrink-0 text-mint" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <NextStopCard currentRoute="/skills" />
    </div>
  );
}
