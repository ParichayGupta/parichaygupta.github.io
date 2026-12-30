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
 * Minimal end-of-page "Next: <page>" card matching the Orbit Dock loop.
 */
export function NextStopCard({ currentRoute, className = '' }: NextStopCardProps) {
  const nextStop = getNextFlightStop(currentRoute);

  return (
    <section
      id="next-stop"
      aria-label={`Next: ${nextStop.label}`}
      className={`mx-auto max-w-[1100px] px-4 pb-12 pt-4 sm:px-6 ${className}`}
    >
      <Link
        href={nextStop.to}
        className={`group block rounded-3xl bg-gradient-to-br p-[1.5px] shadow-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${nextStop.planet.border}`}
      >
        <div
          className={`flex items-center justify-between gap-4 rounded-[22.5px] bg-gradient-to-br px-6 py-5 sm:px-8 ${nextStop.planet.surface}`}
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white/90 shadow-xs dark:border-white/15 dark:bg-white/8">
              <FlightPlanet stop={nextStop} ringed className="h-8 w-8" />
            </div>
            <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl dark:text-white">
              Next: {nextStop.label}
            </h2>
          </div>

          <span
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r text-white shadow-xs transition-transform group-hover:translate-x-0.5 ${nextStop.planet.pillGrad}`}
          >
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </section>
  );
}
