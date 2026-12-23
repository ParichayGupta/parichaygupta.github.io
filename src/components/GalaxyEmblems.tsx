'use client';

import { useId } from 'react';

interface EmblemProps {
  className?: string;
}

/**
 * Radiant Solar Star emblem — used for central active leadership & live solar core states.
 */
export function SunEmblem({ className = 'h-7 w-7' }: EmblemProps) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={`sun-${uid}`} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#ff6b4a" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="26" fill={`url(#sun-${uid})`} fillOpacity="0.22" />
      <g stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round">
        <line x1="32" y1="4" x2="32" y2="11" />
        <line x1="32" y1="53" x2="32" y2="60" />
        <line x1="4" y1="32" x2="11" y2="32" />
        <line x1="53" y1="32" x2="60" y2="32" />
        <line x1="12.2" y1="12.2" x2="17.2" y2="17.2" />
        <line x1="46.8" y1="46.8" x2="51.8" y2="51.8" />
        <line x1="51.8" y1="12.2" x2="46.8" y2="17.2" />
        <line x1="17.2" y1="46.8" x2="12.2" y2="51.8" />
      </g>
      <circle cx="32" cy="32" r="15" fill={`url(#sun-${uid})`} />
    </svg>
  );
}

interface PlanetEmblemProps extends EmblemProps {
  from?: string;
  to?: string;
  ringColor?: string;
}

/**
 * Ringed Exoplanet emblem — represents self-contained worlds (projects, pages, skill elements).
 */
export function PlanetEmblem({
  className = 'h-7 w-7',
  from = '#38bdf8',
  to = '#5b4bff',
  ringColor = '#fbbf24',
}: PlanetEmblemProps) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`pl-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <ellipse
        cx="32"
        cy="32"
        rx="27"
        ry="9"
        transform="rotate(-22 32 32)"
        stroke={ringColor}
        strokeWidth="2.4"
        strokeOpacity="0.85"
      />
      <circle cx="32" cy="32" r="15" fill={`url(#pl-${uid})`} />
      <path
        d="M17.5 34.5C24 38.5 39 38.5 46.5 34.5"
        stroke="white"
        strokeOpacity="0.35"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Gravitational Black Hole with colorful accretion disk — used where items are pulled in
 * (Ctrl+K Command Palette singularity) or lost beyond the event horizon (404).
 */
export function BlackHoleEmblem({ className = 'h-8 w-8' }: EmblemProps) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`bh-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff6b4a" />
          <stop offset="45%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <ellipse
        cx="32"
        cy="32"
        rx="28"
        ry="11"
        transform="rotate(-18 32 32)"
        stroke={`url(#bh-${uid})`}
        strokeWidth="3.5"
      />
      <circle cx="32" cy="32" r="15" fill={`url(#bh-${uid})`} fillOpacity="0.28" />
      <circle cx="32" cy="32" r="11.5" fill="#090714" stroke="#ec4899" strokeWidth="1.5" />
      <path
        d="M8 38C18 34 46 28 56 24"
        stroke="#fbbf24"
        strokeWidth="1.8"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Nebula Star-Cloud emblem — represents cloud infrastructure, archives & origins.
 */
export function NebulaEmblem({ className = 'h-7 w-7' }: EmblemProps) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={`nb-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ec4899" />
          <stop offset="55%" stopColor="#5b4bff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="24" fill={`url(#nb-${uid})`} />
      <circle cx="24" cy="26" r="6" fill="#38bdf8" fillOpacity="0.55" />
      <circle cx="39" cy="36" r="7" fill="#ff6b4a" fillOpacity="0.5" />
      <circle cx="32" cy="31" r="3" fill="#ffffff" />
      <circle cx="19" cy="39" r="1.8" fill="#fbbf24" />
      <circle cx="46" cy="22" r="2" fill="#a5f3fc" />
    </svg>
  );
}

/**
 * Luminous Pulsar / Astronomical Starflare emblem — soft glowing corona with crisp fine diffraction rays.
 */
export function StarEmblem({
  className = 'h-6 w-6',
  color = '#fbbf24',
}: EmblemProps & { color?: string }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={`star-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="28%" stopColor={color} stopOpacity="0.9" />
          <stop offset="65%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="20" fill={`url(#star-${uid})`} />
      <path
        d="M24 5L25.3 22.7L43 24L25.3 25.3L24 43L22.7 25.3L5 24L22.7 22.7L24 5Z"
        fill="#ffffff"
        fillOpacity="0.9"
      />
      <circle cx="24" cy="24" r="3" fill="#ffffff" />
    </svg>
  );
}

/**
 * Shield Magnetosphere emblem — represents test coverage, security & defense.
 */
export function MagnetosphereEmblem({ className = 'h-7 w-7' }: EmblemProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M32 6L52 14V30C52 43.5 43.2 54.4 32 58C20.8 54.4 12 43.5 12 30V14L32 6Z"
        fill="#10b981"
        fillOpacity="0.18"
        stroke="#10b981"
        strokeWidth="2.5"
      />
      <circle cx="32" cy="31" r="8" fill="#38bdf8" fillOpacity="0.8" />
      <ellipse
        cx="32"
        cy="31"
        rx="15"
        ry="5.5"
        transform="rotate(-18 32 31)"
        stroke="#fbbf24"
        strokeWidth="2"
      />
    </svg>
  );
}
