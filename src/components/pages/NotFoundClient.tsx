'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { FiHome, FiTerminal, FiRefreshCw } from 'react-icons/fi';
import { MagneticButton } from '@/components/MagneticButton';
import { BlackHoleEmblem } from '@/components/GalaxyEmblems';

export function NotFoundClient() {
  const rawPathname = usePathname();
  const [displayPath, setDisplayPath] = useState('/404');
  const reduced = useReducedMotion();
  const [pings, setPings] = useState(0);

  useEffect(() => {
    if (rawPathname) setDisplayPath(rawPathname);
  }, [rawPathname]);

  return (
    <div className="bg-notebook-grid">
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticker-shadow w-full overflow-hidden rounded-3xl border border-black/12 bg-white dark:border-white/15 dark:bg-obsidian-elevated"
        >
          <div className="h-2.5 w-full bg-gradient-to-r from-coral via-berry via-accent to-sky" />
          <div className="p-6 sm:p-10">
            <div className="mx-auto mb-4 flex justify-center">
              <BlackHoleEmblem className={`h-16 w-16 ${reduced ? '' : 'animate-cosmic-orbit'}`} />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-coral/35 bg-coral/10 px-3 py-1 font-mono text-xs font-semibold text-coral">
              <FiTerminal className="h-3.5 w-3.5" />
              HTTP 404 · EventHorizon · RouteNotFoundException
            </div>

            <h1 className="mt-4 font-script text-7xl font-bold tracking-tight text-ink sm:text-8xl dark:text-chalk">
              <span className="bg-gradient-to-r from-coral via-berry to-sky bg-clip-text text-transparent">
                404
              </span>
            </h1>

            <p className="mt-3 font-mono text-xs text-black/60 sm:text-sm dark:text-white/60">
              Pulled into a black hole — no route mapped for{' '}
              <code className="text-coral dark:text-sunny">{displayPath}</code>
            </p>

            <div className="mx-auto mt-6 max-w-md rounded-2xl border border-sunny/40 bg-sunny/12 p-4 text-left font-mono text-xs text-black/80 dark:text-white/80">
              <div>at PortfolioDispatcher.resolve({displayPath})</div>
              <div className="text-coral dark:text-sunny">
                Caused by: CoffeeCupEmptyException (retry count: {pings})
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton
                as={Link}
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral via-berry to-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
              >
                <FiHome className="h-4 w-4" aria-hidden="true" />
                <span>Home</span>
                <span className="font-mono text-[10.5px] opacity-80">· Solar Launchpad</span>
              </MagneticButton>
              <button
                type="button"
                onClick={() => setPings((p) => p + 1)}
                className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-paper px-4 py-2.5 font-mono text-xs text-ink hover:border-sky dark:border-white/15 dark:bg-obsidian dark:text-chalk"
              >
                <FiRefreshCw className="h-3.5 w-3.5" />
                Ping Dispatcher ({pings})
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
