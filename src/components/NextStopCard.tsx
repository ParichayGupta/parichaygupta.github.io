'use client';

import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import {
  FlightPlanet,
  getNextFlightStop,
  type FlightStop,
} from '@/lib/flightPath';

interface NextStopCardProps {
  currentRoute: FlightStop['to'];
  className?: string;
}

/**
 * End-of-page "Next stop" planet card ordered by the Orbit Dock loop (Contact -> Home).
 */
export function NextStopCard({ currentRoute, className = '' }: NextStopCardProps) {
  const nextStop = getNextFlightStop(currentRoute);

  return (
    <section
      id="next-stop"
      aria-label={`Next stop: ${nextStop.label}`}
      className={`mx-auto max-w-6xl px-4 pb-10 pt-4 sm:px-6 ${className}`}
    >
      <div className={`rounded-3xl bg-gradient-to-br p-[1.5px] shadow-md ${nextStop.planet.border}`}>
        <div
          className={`relative overflow-hidden rounded-[22.5px] bg-gradient-to-br p-6 sm:p-7 ${nextStop.planet.surface}`}
        >
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white/90 shadow-xs dark:border-white/15 dark:bg-white/8">
                <FlightPlanet stop={nextStop} ringed className="h-10 w-10" />
              </div>

              <div>
                <p className={`font-mono text-[11px] font-bold uppercase tracking-widest ${nextStop.planet.textAccent}`}>
                  Next Stop · Flight Path
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                  <h2 className="font-serif text-3xl tracking-tight text-ink dark:text-white">
                    {nextStop.label}
                  </h2>
                  <span className="font-mono text-xs text-black/55 dark:text-white/60">
                    {nextStop.label} · {nextStop.subtitle}
                  </span>
                </div>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-black/70 sm:text-sm dark:text-slate-200/85">
                  {nextStop.teaser}
                </p>
              </div>
            </div>

            <Link
              href={nextStop.to}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian ${nextStop.planet.pillGrad}`}
            >
              <span>{nextStop.label}</span>
              <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
