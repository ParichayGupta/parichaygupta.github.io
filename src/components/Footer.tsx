'use client';

import { useEffect, useState } from 'react';
import { PROFILE } from '@/data/profile';
import { PlanetEmblem, NebulaEmblem, StarEmblem } from '@/components/GalaxyEmblems';

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative z-10 overflow-hidden border-t border-black/10 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-[#090714]/85">
      {/* Top Prismatic Galaxy Rim */}
      <div
        aria-hidden="true"
        className="h-[1.5px] w-full bg-gradient-to-r from-coral/70 via-sunny/75 via-mint/70 to-sky/75"
      />

      {/* Soft Cosmic Nebula Wash Inside Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_90%_at_15%_50%,rgba(91,75,255,0.08),transparent_65%),radial-gradient(ellipse_50%_90%_at_85%_50%,rgba(56,189,248,0.09),transparent_65%)] dark:bg-[radial-gradient(ellipse_55%_90%_at_15%_50%,rgba(139,124,255,0.16),transparent_65%),radial-gradient(ellipse_50%_90%_at_85%_50%,rgba(236,72,153,0.12),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-9 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          {/* Cosmic Signature Block */}
          <div className="flex items-center gap-4">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-gradient-to-br from-indigo-50 via-white to-sky-50 shadow-xs dark:border-white/15 dark:from-[#161233] dark:via-[#12102a] dark:to-[#0c1a32]">
              <PlanetEmblem
                className="h-9 w-9"
                from="#ff6b4a"
                to="#5b4bff"
                ringColor="#38bdf8"
              />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <p className="bg-gradient-to-r from-accent via-berry to-coral bg-clip-text font-script text-3xl font-bold text-transparent dark:from-sky dark:via-accent-bright dark:to-sunny">
                  {PROFILE.name}
                </p>
                <StarEmblem className="h-4 w-4 shrink-0" color="#fbbf24" />
              </div>
              <p className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-xs text-black/65 dark:text-white/65">
                <NebulaEmblem className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {PROFILE.title} · {PROFILE.yearsExperience} years in orbit
                </span>
              </p>
            </div>
          </div>

          {/* Tech Orbit Signature & Copyright (No Links) */}
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/85 px-3.5 py-1 font-mono text-[11px] text-black/70 shadow-2xs dark:border-white/12 dark:bg-white/5 dark:text-slate-200/80">
              <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              {PROFILE.headlineSubtitle}
            </span>
            <p className="font-mono text-xs text-black/60 dark:text-white/60">
              &copy; {year} {PROFILE.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
