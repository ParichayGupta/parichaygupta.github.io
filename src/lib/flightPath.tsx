'use client';

export interface FlightStop {
  id: 'home' | 'skills' | 'experience' | 'projects' | 'about' | 'contact';
  to: '/' | '/skills' | '/experience' | '/projects' | '/about' | '/contact';
  label: 'Home' | 'Skills' | 'Experience' | 'Projects' | 'About' | 'Contact';
  subtitle: string;
  teaser: string;
  planet: {
    from: string;
    to: string;
    ring: string;
    border: string;
    pillGrad: string;
    surface: string;
    textAccent: string;
  };
}

export const FLIGHT_STOPS: readonly FlightStop[] = [
  {
    id: 'home',
    to: '/',
    label: 'Home',
    subtitle: 'Solar Launchpad',
    teaser: 'Return to the Solar Core hero, interactive skill constellation, and mission chapters.',
    planet: {
      from: '#ff6b4a',
      to: '#fbbf24',
      ring: '#38bdf8',
      border: 'from-coral/65 via-sunny/60 to-sky/60',
      pillGrad: 'from-coral via-rose-500 to-sunny',
      surface: 'from-orange-50/90 via-white to-amber-50/90 dark:from-[#211116]/95 dark:via-[#181226]/95 dark:to-[#1d1710]/95',
      textAccent: 'text-coral dark:text-sunny',
    },
  },
  {
    id: 'skills',
    to: '/skills',
    label: 'Skills',
    subtitle: 'Periodic Table',
    teaser: 'Inspect 30 verified engineering elements grouped across core Java, cloud, data, and AI.',
    planet: {
      from: '#5b4bff',
      to: '#38bdf8',
      ring: '#ec4899',
      border: 'from-accent/65 via-indigo-500/60 to-sky/65',
      pillGrad: 'from-accent via-indigo-500 to-sky',
      surface: 'from-indigo-50/90 via-white to-sky-50/90 dark:from-[#131130]/95 dark:via-[#151232]/95 dark:to-[#0d1c2e]/95',
      textAccent: 'text-accent dark:text-sky',
    },
  },
  {
    id: 'experience',
    to: '/experience',
    label: 'Experience',
    subtitle: 'Orbit Log',
    teaser: 'Trace 6 years of production commits across KPMG Assurance & Consulting and Cognizant.',
    planet: {
      from: '#10b981',
      to: '#38bdf8',
      ring: '#fbbf24',
      border: 'from-mint/65 via-teal-500/60 to-sky/65',
      pillGrad: 'from-emerald-500 via-teal-500 to-sky',
      surface: 'from-emerald-50/90 via-white to-cyan-50/90 dark:from-[#0c211c]/95 dark:via-[#11192a]/95 dark:to-[#0c1c29]/95',
      textAccent: 'text-emerald-700 dark:text-mint',
    },
  },
  {
    id: 'projects',
    to: '/projects',
    label: 'Projects',
    subtitle: 'Case Studies',
    teaser: 'Explore planetary systems, interactive case studies, and animated architecture flows.',
    planet: {
      from: '#ec4899',
      to: '#8b7cff',
      ring: '#fbbf24',
      border: 'from-berry/65 via-fuchsia-500/60 to-accent/65',
      pillGrad: 'from-berry via-fuchsia-500 to-accent',
      surface: 'from-pink-50/90 via-white to-purple-50/90 dark:from-[#231024]/95 dark:via-[#17122e]/95 dark:to-[#191230]/95',
      textAccent: 'text-berry dark:text-pink-300',
    },
  },
  {
    id: 'about',
    to: '/about',
    label: 'About',
    subtitle: 'Story Chapters',
    teaser: 'Read chapters from Indore engineering foundations to distributed systems and 599-day streak.',
    planet: {
      from: '#f59e0b',
      to: '#ff6b4a',
      ring: '#10b981',
      border: 'from-sunny/70 via-coral/60 to-mint/60',
      pillGrad: 'from-amber-500 via-orange-500 to-coral',
      surface: 'from-amber-50/90 via-white to-orange-50/90 dark:from-[#22170e]/95 dark:via-[#1b1424]/95 dark:to-[#1b1116]/95',
      textAccent: 'text-amber-700 dark:text-sunny',
    },
  },
  {
    id: 'contact',
    to: '/contact',
    label: 'Contact',
    subtitle: 'Subspace Relay',
    teaser: 'Connect over LinkedIn, GitHub, Instagram, or launch a message directly via Spring Mail API.',
    planet: {
      from: '#38bdf8',
      to: '#5b4bff',
      ring: '#ff6b4a',
      border: 'from-sky/70 via-accent/60 to-coral/60',
      pillGrad: 'from-sky-500 via-indigo-500 to-coral',
      surface: 'from-sky-50/90 via-white to-indigo-50/90 dark:from-[#0c1c2e]/95 dark:via-[#13142e]/95 dark:to-[#1d1222]/95',
      textAccent: 'text-sky-700 dark:text-sky',
    },
  },
] as const;

export function getFlightStopIndex(pathname: string | null): number {
  if (!pathname) return 0;
  return FLIGHT_STOPS.findIndex((s) =>
    s.to === '/' ? pathname === '/' : pathname === s.to || pathname.startsWith(`${s.to}/`)
  );
}

export function getNextFlightStop(currentRoute: FlightStop['to']): FlightStop {
  const idx = FLIGHT_STOPS.findIndex((s) => s.to === currentRoute);
  const nextIdx = idx >= 0 ? (idx + 1) % FLIGHT_STOPS.length : 0;
  return FLIGHT_STOPS[nextIdx];
}

interface FlightPlanetProps {
  stop: FlightStop;
  ringed?: boolean;
  className?: string;
}

/**
 * Deterministic inline planet icon for Orbit Dock & Next Stop cards.
 * Active planet wears a glowing orbital ring; inactive planets stay compact spheres.
 */
export function FlightPlanet({ stop, ringed = false, className = 'h-5 w-5' }: FlightPlanetProps) {
  const gradId = `fp-${stop.id}`;
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={gradId} x1="8" y1="8" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stop.planet.from} />
          <stop offset="100%" stopColor={stop.planet.to} />
        </linearGradient>
      </defs>

      {ringed && (
        <ellipse
          cx="18"
          cy="18"
          rx="15.5"
          ry="5.8"
          transform="rotate(-20 18 18)"
          stroke={stop.planet.ring}
          strokeWidth="2"
          strokeOpacity="0.92"
        />
      )}

      <circle
        cx="18"
        cy="18"
        r={ringed ? 8.8 : 7.8}
        fill={`url(#${gradId})`}
      />

      {/* Specular crescent highlight */}
      <path
        d="M12.5 14.5C14 12.2 16.5 11.2 19 11.4"
        stroke="#ffffff"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {ringed && (
        <path
          d="M6.2 21.8C12 24.4 24.5 20.5 30 14.4"
          stroke={stop.planet.ring}
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.95"
        />
      )}
    </svg>
  );
}

/**
 * Compact rocket icon that rides atop the active planet and flies across the dock on route change.
 */
export function DockRocket({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M13.5 3C16.8 3 19.5 4.2 20.4 4.8C20.1 8.5 18.6 12.4 15.2 15.8L11.6 17.2L6.8 12.4L8.2 8.8C10.1 5.9 12.1 4.1 13.5 3Z"
        fill="#ffffff"
        stroke="#1e1b4b"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="14.5" cy="9.5" r="1.8" fill="#38bdf8" stroke="#1e1b4b" strokeWidth="1" />
      <path d="M8.2 8.8L4.5 9.6L6.8 12.4" fill="#ff6b4a" stroke="#1e1b4b" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M15.2 15.8L14.4 19.5L11.6 17.2" fill="#ff6b4a" stroke="#1e1b4b" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M7.6 14.8L4.5 19.5L9.2 16.4" fill="#fbbf24" />
    </svg>
  );
}
