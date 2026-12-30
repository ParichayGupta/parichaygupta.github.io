'use client';

import { useEffect, useState } from 'react';
import { PROFILE } from '@/data/profile';
import { PlanetEmblem, StarEmblem } from '@/components/GalaxyEmblems';

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative z-10 border-t border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-[1100px] px-4 pt-8 pb-28 sm:px-6 sm:pb-28">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <PlanetEmblem
              className="h-7 w-7 shrink-0"
              from="#ff6b4a"
              to="#5b4bff"
              ringColor="#38bdf8"
            />
            <div className="flex items-center gap-2">
              <p className="bg-gradient-to-r from-accent via-berry to-coral bg-clip-text font-script text-2xl font-bold text-transparent dark:from-sky dark:via-accent-bright dark:to-sunny">
                {PROFILE.name}
              </p>
              <StarEmblem className="h-3.5 w-3.5 shrink-0" color="#fbbf24" />
            </div>
          </div>

          <p className="font-mono text-xs text-black/60 dark:text-white/60">
            &copy; {year} {PROFILE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
