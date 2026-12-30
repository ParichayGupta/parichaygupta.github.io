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
 * Boxless end-of-page "Next: <page>" planet prompt matching the Orbit Dock loop.
 */
export function NextStopCard({ currentRoute, className = '' }: NextStopCardProps) {
  const nextStop = getNextFlightStop(currentRoute);

  return (
    <section
      id="next-stop"
      aria-label={`Next: ${nextStop.label}`}
      className={`mx-auto max-w-[1100px] px-4 pt-4 pb-12 sm:px-6 ${className}`}
    >
      <div className="border-t border-black/10 pt-8 dark:border-white/10">
        <Link
          href={nextStop.to}
          className="group inline-flex items-center gap-4 py-2 transition-transform hover:translate-x-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <FlightPlanet stop={nextStop} ringed className="h-9 w-9 shrink-0" />
          <span className="font-serif text-2xl tracking-tight text-ink sm:text-3xl dark:text-white">
            Next: {nextStop.label}
          </span>
          <FiArrowRight
            className="h-5 w-5 text-coral transition-transform group-hover:translate-x-1 dark:text-sky"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
