'use client';

import { useId, type ReactElement } from 'react';

export type StarTypeId =
  | 'emerald-pulsar'
  | 'blue-giant'
  | 'nova'
  | 'solar-core'
  | 'red-supergiant'
  | 'white-dwarf'
  | 'binary-star'
  | 'quasar';

export const DEFAULT_STAR_TYPE: StarTypeId = 'solar-core';

export interface StarRenderProps {
  theme: 'light' | 'dark';
  reduced: boolean;
  spriteUrl: string | null;
  sizePx: number;
}

export interface StarTypeDefinition {
  id: StarTypeId;
  label: string;
  sizePx: number;
  coronaColors: {
    lightInner: string;
    lightMid: string;
    darkInner: string;
    darkMid: string;
  };
  coronaScale: number;
  render: (props: StarRenderProps) => ReactElement;
}

// Offscreen-canvas glow sprite cache (no per-frame shadowBlur or blur filters)
const glowSpriteCache = new Map<string, string>();

/**
 * Generates and caches a crisp 2x high-DPI radial glow sprite on an offscreen canvas
 * once per (starType, theme). Returns null during SSR.
 */
export function getCachedGlowSprite(
  type: StarTypeId,
  theme: 'light' | 'dark'
): string | null {
  if (typeof document === 'undefined') return null;
  if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return null;

  const key = `${type}:${theme}`;
  const cached = glowSpriteCache.get(key);
  if (cached) return cached;

  const def = STAR_TYPES[type] ?? STAR_TYPES[DEFAULT_STAR_TYPE];
  const logicalSize = Math.round(def.sizePx * def.coronaScale);
  const pixelSize = logicalSize * 2; // 2x retina crispness

  const canvas = document.createElement('canvas');
  canvas.width = pixelSize;
  canvas.height = pixelSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const c = logicalSize;
  const r = logicalSize;
  const grad = ctx.createRadialGradient(c, c, r * 0.08, c, c, r);
  if (theme === 'light') {
    grad.addColorStop(0, def.coronaColors.lightInner);
    grad.addColorStop(0.45, def.coronaColors.lightMid);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
  } else {
    grad.addColorStop(0, def.coronaColors.darkInner);
    grad.addColorStop(0.48, def.coronaColors.darkMid);
    grad.addColorStop(1, 'rgba(9,7,20,0)');
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, pixelSize, pixelSize);

  const url = canvas.toDataURL('image/png');
  glowSpriteCache.set(key, url);
  return url;
}

function CachedCorona({
  spriteUrl,
  diameter,
}: {
  spriteUrl: string | null;
  diameter: number;
}) {
  if (!spriteUrl) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={spriteUrl}
      alt=""
      aria-hidden="true"
      width={diameter}
      height={diameter}
      style={{ width: `${diameter}px`, height: `${diameter}px` }}
      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none"
    />
  );
}

/**
 * Emerald Pulsar: tiny green-white core, two opposite sweeping beams, rhythmic pulse rings.
 */
export function renderEmeraldPulsar({ theme, reduced, spriteUrl, sizePx }: StarRenderProps) {
  const uid = useId().replace(/:/g, '');
  const isLight = theme === 'light';
  const beamStroke = isLight ? '#047857' : '#6ee7b7';
  const ringStroke = isLight ? '#059669' : '#34d399';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona spriteUrl={spriteUrl} diameter={Math.round(sizePx * 1.9)} />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`ep-core-${uid}`} cx="42%" cy="40%" r="58%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#6ee7b7" />
            <stop offset="82%" stopColor="#059669" />
            <stop offset="100%" stopColor={isLight ? '#022c22' : '#064e3b'} />
          </radialGradient>
          <linearGradient id={`ep-beam-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={beamStroke} stopOpacity="0" />
            <stop offset="42%" stopColor="#a7f3d0" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="58%" stopColor="#a7f3d0" stopOpacity="0.9" />
            <stop offset="100%" stopColor={beamStroke} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Rhythmic pulse rings */}
        <circle
          cx="32"
          cy="32"
          r="20"
          stroke={ringStroke}
          strokeWidth={isLight ? '1.8' : '1.4'}
          strokeOpacity="0.7"
          className={reduced ? '' : 'animate-star-pulse-a'}
        />
        <circle
          cx="32"
          cy="32"
          r="20"
          stroke={ringStroke}
          strokeWidth={isLight ? '1.5' : '1.1'}
          strokeOpacity="0.55"
          className={reduced ? '' : 'animate-star-pulse-b'}
        />

        {/* Two opposite sweeping polar beams */}
        <g className={reduced ? '' : 'animate-star-beam'}>
          <polygon points="32,29 2,24 2,40 32,35" fill={`url(#ep-beam-${uid})`} opacity="0.88" />
          <polygon points="32,29 62,24 62,40 32,35" fill={`url(#ep-beam-${uid})`} opacity="0.88" />
        </g>

        {/* Tiny intense green-white magnetized core with dark rim */}
        <circle
          cx="32"
          cy="32"
          r="7.2"
          fill={`url(#ep-core-${uid})`}
          stroke={isLight ? '#022c22' : '#047857'}
          strokeWidth={isLight ? '1.6' : '1'}
        />
        <circle cx="32" cy="32" r="2.6" fill="#ffffff" />
      </svg>
    </span>
  );
}

/**
 * Blue Giant: large sphere, white-hot center to deep blue, grainy surface, wide soft corona.
 */
export function renderBlueGiant({ theme, reduced, spriteUrl, sizePx }: StarRenderProps) {
  const uid = useId().replace(/:/g, '');
  const isLight = theme === 'light';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona spriteUrl={spriteUrl} diameter={Math.round(sizePx * 2.1)} />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`bg-sphere-${uid}`} cx="38%" cy="35%" r="62%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor="#bae6fd" />
            <stop offset="60%" stopColor={isLight ? '#0284c7' : '#38bdf8'} />
            <stop offset="86%" stopColor={isLight ? '#1e40af' : '#1d4ed8'} />
            <stop offset="100%" stopColor={isLight ? '#0f172a' : '#1e1b4b'} />
          </radialGradient>
          <clipPath id={`bg-clip-${uid}`}>
            <circle cx="32" cy="32" r="22" />
          </clipPath>
        </defs>

        {/* Large blue giant photosphere with dark limb rim */}
        <circle
          cx="32"
          cy="32"
          r="22"
          fill={`url(#bg-sphere-${uid})`}
          stroke={isLight ? '#0f172a' : '#1d4ed8'}
          strokeWidth={isLight ? '1.8' : '1.1'}
        />

        {/* Subtle grainy convective surface mottled texture */}
        <g clipPath={`url(#bg-clip-${uid})`} className={reduced ? '' : 'animate-star-plasma'}>
          <circle cx="24" cy="22" r="4.5" fill="#ffffff" fillOpacity="0.22" />
          <circle cx="40" cy="26" r="5" fill="#0f172a" fillOpacity="0.18" />
          <circle cx="27" cy="40" r="5.5" fill="#0f172a" fillOpacity="0.22" />
          <circle cx="41" cy="41" r="3.6" fill="#bae6fd" fillOpacity="0.24" />
          <circle cx="19" cy="33" r="3.2" fill="#e0f2fe" fillOpacity="0.2" />
          <circle cx="35" cy="18" r="2.8" fill="#0c4a6e" fillOpacity="0.2" />
        </g>

        {/* Specular white-hot core gleam */}
        <circle cx="28" cy="27" r="5.5" fill="#ffffff" fillOpacity="0.72" />
      </svg>
    </span>
  );
}

/**
 * Nova: white flash core, ragged expanding gas shell, ejected streaks, periodic outburst.
 */
export function renderNova({ theme, reduced, spriteUrl, sizePx }: StarRenderProps) {
  const uid = useId().replace(/:/g, '');
  const isLight = theme === 'light';
  const rim = isLight ? '#4a044e' : '#a21caf';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona spriteUrl={spriteUrl} diameter={Math.round(sizePx * 1.95)} />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`nv-shell-${uid}`} cx="50%" cy="50%" r="54%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="32%" stopColor="#f5d0fe" />
            <stop offset="68%" stopColor={isLight ? '#db2777' : '#ec4899'} />
            <stop offset="100%" stopColor={rim} />
          </radialGradient>
        </defs>

        {/* Ejected radial streaks + ragged expanding gas shell */}
        <g className={reduced ? '' : 'animate-star-nova'}>
          <path
            d="M32 6L36 19L49 11L41 24L57 24L44 32L56 42L41 40L44 55L33 44L25 57L24 42L10 47L20 35L7 28L21 24L13 11L27 19Z"
            fill={`url(#nv-shell-${uid})`}
            stroke={rim}
            strokeWidth={isLight ? '1.5' : '0.9'}
            strokeLinejoin="round"
          />
          {/* High-velocity ejected plasma streaks */}
          <g stroke={isLight ? '#be185d' : '#fdf4ff'} strokeWidth="1.6" strokeLinecap="round">
            <line x1="32" y1="2" x2="32" y2="10" />
            <line x1="56" y1="12" x2="49" y2="18" />
            <line x1="60" y1="36" x2="52" y2="35" />
            <line x1="8" y1="50" x2="15" y2="44" />
            <line x1="6" y1="20" x2="13" y2="23" />
          </g>
        </g>

        {/* White flash core */}
        <circle cx="32" cy="32" r="6.8" fill="#ffffff" stroke={isLight ? '#831843' : '#f472b6'} strokeWidth="1.2" />
        <circle cx="32" cy="32" r="3.4" fill="#ffffff" />
      </svg>
    </span>
  );
}

/**
 * Solar Core: white-yellow center, churning orange plasma layers, looping flares.
 */
export function renderSolarCore({ theme, reduced, spriteUrl, sizePx }: StarRenderProps) {
  const uid = useId().replace(/:/g, '');
  const isLight = theme === 'light';
  const limbRim = isLight ? '#7c2d12' : '#ea580c';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona spriteUrl={spriteUrl} diameter={Math.round(sizePx * 1.95)} />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`sc-core-${uid}`} cx="44%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor="#fef08a" />
            <stop offset="65%" stopColor="#fb923c" />
            <stop offset="90%" stopColor={isLight ? '#c2410c' : '#ea580c'} />
            <stop offset="100%" stopColor={limbRim} />
          </radialGradient>
        </defs>

        {/* Looping magnetic prominence flares arching off limbs */}
        <g className={reduced ? '' : 'animate-star-plasma'}>
          <path
            d="M18 19C11 10 21 4 29 14"
            stroke={isLight ? '#c2410c' : '#fb923c'}
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M46 45C54 53 43 60 35 49"
            stroke={isLight ? '#ea580c' : '#fbbf24'}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M47 21C55 15 58 26 48 31"
            stroke={isLight ? '#9a3412' : '#f97316'}
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Churning orange plasma sphere */}
        <circle
          cx="32"
          cy="32"
          r="17"
          fill={`url(#sc-core-${uid})`}
          stroke={limbRim}
          strokeWidth={isLight ? '1.7' : '1.1'}
        />

        {/* Inner white-yellow fusion core & plasma eddy rings */}
        <circle cx="30" cy="30" r="8.5" fill="#fef08a" fillOpacity="0.65" />
        <circle cx="30" cy="30" r="4.5" fill="#ffffff" fillOpacity="0.92" />
      </svg>
    </span>
  );
}

/**
 * Red Supergiant: massive deep crimson-vermilion sphere with cool starspots & boiling convective cells.
 */
export function renderRedSupergiant({ theme, reduced, spriteUrl, sizePx }: StarRenderProps) {
  const uid = useId().replace(/:/g, '');
  const isLight = theme === 'light';
  const edge = isLight ? '#450a0a' : '#7f1d1d';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona spriteUrl={spriteUrl} diameter={Math.round(sizePx * 2.0)} />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`rs-body-${uid}`} cx="40%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="32%" stopColor="#f97316" />
            <stop offset="70%" stopColor={isLight ? '#dc2626' : '#ef4444'} />
            <stop offset="100%" stopColor={edge} />
          </radialGradient>
          <clipPath id={`rs-clip-${uid}`}>
            <circle cx="32" cy="32" r="22" />
          </clipPath>
        </defs>

        <circle
          cx="32"
          cy="32"
          r="22"
          fill={`url(#rs-body-${uid})`}
          stroke={edge}
          strokeWidth={isLight ? '1.8' : '1.2'}
        />

        {/* Boiling convective patches & dark magnetic starspots */}
        <g clipPath={`url(#rs-clip-${uid})`} className={reduced ? '' : 'animate-star-plasma'}>
          <circle cx="24" cy="24" r="5" fill="#fed7aa" fillOpacity="0.28" />
          <circle cx="41" cy="28" r="3.4" fill="#450a0a" fillOpacity="0.55" />
          <circle cx="26" cy="40" r="2.8" fill="#450a0a" fillOpacity="0.5" />
          <circle cx="38" cy="42" r="4.5" fill="#fb923c" fillOpacity="0.25" />
        </g>
      </svg>
    </span>
  );
}

/**
 * White Dwarf: compact high-density blue-white diamond core encircled by a glowing planetary nebula ring.
 */
export function renderWhiteDwarf({ theme, reduced, spriteUrl, sizePx }: StarRenderProps) {
  const uid = useId().replace(/:/g, '');
  const isLight = theme === 'light';
  const rim = isLight ? '#0c4a6e' : '#0284c7';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona spriteUrl={spriteUrl} diameter={Math.round(sizePx * 2.1)} />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`wd-core-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor={rim} />
          </radialGradient>
        </defs>

        {/* Delicate hexagonal planetary nebula shell */}
        <polygon
          points="32,7 53,19 53,45 32,57 11,45 11,19"
          stroke={isLight ? '#0369a1' : '#7dd3fc'}
          strokeWidth={isLight ? '1.8' : '1.4'}
          strokeOpacity="0.72"
          fill={isLight ? '#0284c7' : '#38bdf8'}
          fillOpacity="0.12"
          className={reduced ? '' : 'animate-star-plasma'}
        />

        {/* Dense razor-sharp dwarf sphere + cross glint */}
        <circle
          cx="32"
          cy="32"
          r="9.5"
          fill={`url(#wd-core-${uid})`}
          stroke={rim}
          strokeWidth={isLight ? '1.6' : '1.1'}
        />
        <path
          d="M32 16L33.8 30.2L48 32L33.8 33.8L32 48L30.2 33.8L16 32L30.2 30.2Z"
          fill="#ffffff"
          fillOpacity="0.92"
        />
      </svg>
    </span>
  );
}

/**
 * Binary Star: twin orbiting companion stars linked by a curved golden plasma stream.
 */
export function renderBinaryStar({ theme, reduced, spriteUrl, sizePx }: StarRenderProps) {
  const uid = useId().replace(/:/g, '');
  const isLight = theme === 'light';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona spriteUrl={spriteUrl} diameter={Math.round(sizePx * 1.95)} />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`bn-a-${uid}`} cx="38%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor={isLight ? '#9a3412' : '#ea580c'} />
          </radialGradient>
          <radialGradient id={`bn-b-${uid}`} cx="38%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor={isLight ? '#312e81' : '#4f46e5'} />
          </radialGradient>
        </defs>

        <g className={reduced ? '' : 'animate-star-binary'}>
          {/* Shared barycentric orbit ellipse */}
          <circle
            cx="32"
            cy="32"
            r="16"
            stroke={isLight ? '#9a3412' : '#fbbf24'}
            strokeWidth="1.2"
            strokeDasharray="3 3"
            strokeOpacity="0.65"
          />
          {/* Roche-lobe mass-transfer plasma bridge */}
          <path
            d="M20 26C29 22 36 41 45 37"
            stroke={isLight ? '#d97706' : '#fde047'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.8"
          />
          {/* Amber-coral primary star */}
          <circle
            cx="20"
            cy="26"
            r="9.5"
            fill={`url(#bn-a-${uid})`}
            stroke={isLight ? '#7c2d12' : '#ea580c'}
            strokeWidth={isLight ? '1.6' : '1'}
          />
          {/* Sky-indigo companion dwarf */}
          <circle
            cx="45"
            cy="37"
            r="7.2"
            fill={`url(#bn-b-${uid})`}
            stroke={isLight ? '#1e1b4b' : '#38bdf8'}
            strokeWidth={isLight ? '1.5' : '1'}
          />
        </g>
      </svg>
    </span>
  );
}

/**
 * Quasar: blazing gold-violet core surrounded by tilted accretion ring and polar jets.
 */
export function renderQuasar({ theme, reduced, spriteUrl, sizePx }: StarRenderProps) {
  const uid = useId().replace(/:/g, '');
  const isLight = theme === 'light';
  const jetColor = isLight ? '#6d28d9' : '#c4b5fd';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona spriteUrl={spriteUrl} diameter={Math.round(sizePx * 2.0)} />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`qs-core-${uid}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#fde047" />
            <stop offset="100%" stopColor={isLight ? '#5b21b6' : '#7c3aed'} />
          </radialGradient>
        </defs>

        {/* Relativistic perpendicular polar jets */}
        <polygon points="32,32 28,2 36,2" fill={jetColor} fillOpacity="0.82" />
        <polygon points="32,32 28,62 36,62" fill={jetColor} fillOpacity="0.82" />

        {/* Tilted glowing accretion ring */}
        <ellipse
          cx="32"
          cy="32"
          rx="23"
          ry="8"
          transform="rotate(-18 32 32)"
          stroke={isLight ? '#b45309' : '#fbbf24'}
          strokeWidth={isLight ? '2.4' : '2'}
          className={reduced ? '' : 'animate-star-nova'}
        />

        {/* Singularity active core */}
        <circle
          cx="32"
          cy="32"
          r="9"
          fill={`url(#qs-core-${uid})`}
          stroke={isLight ? '#3b0764' : '#a78bfa'}
          strokeWidth={isLight ? '1.6' : '1.1'}
        />
        <circle cx="32" cy="32" r="3.2" fill="#ffffff" />
      </svg>
    </span>
  );
}

export const STAR_TYPES: Record<StarTypeId, StarTypeDefinition> = {
  'emerald-pulsar': {
    id: 'emerald-pulsar',
    label: 'Emerald Pulsar',
    sizePx: 32,
    coronaScale: 1.9,
    coronaColors: {
      lightInner: 'rgba(5, 150, 105, 0.36)',
      lightMid: 'rgba(16, 185, 129, 0.14)',
      darkInner: 'rgba(52, 211, 153, 0.45)',
      darkMid: 'rgba(16, 185, 129, 0.16)',
    },
    render: renderEmeraldPulsar,
  },
  'blue-giant': {
    id: 'blue-giant',
    label: 'Blue Giant',
    sizePx: 44,
    coronaScale: 2.1,
    coronaColors: {
      lightInner: 'rgba(29, 78, 216, 0.34)',
      lightMid: 'rgba(2, 132, 199, 0.15)',
      darkInner: 'rgba(56, 189, 248, 0.48)',
      darkMid: 'rgba(59, 130, 246, 0.18)',
    },
    render: renderBlueGiant,
  },
  nova: {
    id: 'nova',
    label: 'Nova',
    sizePx: 38,
    coronaScale: 1.95,
    coronaColors: {
      lightInner: 'rgba(190, 24, 93, 0.36)',
      lightMid: 'rgba(219, 39, 119, 0.14)',
      darkInner: 'rgba(244, 114, 182, 0.48)',
      darkMid: 'rgba(236, 72, 153, 0.18)',
    },
    render: renderNova,
  },
  'solar-core': {
    id: 'solar-core',
    label: 'Solar Core',
    sizePx: 36,
    coronaScale: 1.95,
    coronaColors: {
      lightInner: 'rgba(234, 88, 12, 0.36)',
      lightMid: 'rgba(245, 158, 11, 0.16)',
      darkInner: 'rgba(251, 146, 60, 0.5)',
      darkMid: 'rgba(251, 191, 36, 0.2)',
    },
    render: renderSolarCore,
  },
  'red-supergiant': {
    id: 'red-supergiant',
    label: 'Red Supergiant',
    sizePx: 46,
    coronaScale: 2.0,
    coronaColors: {
      lightInner: 'rgba(185, 28, 28, 0.34)',
      lightMid: 'rgba(239, 68, 68, 0.14)',
      darkInner: 'rgba(239, 68, 68, 0.45)',
      darkMid: 'rgba(220, 38, 38, 0.16)',
    },
    render: renderRedSupergiant,
  },
  'white-dwarf': {
    id: 'white-dwarf',
    label: 'White Dwarf',
    sizePx: 26,
    coronaScale: 2.1,
    coronaColors: {
      lightInner: 'rgba(3, 105, 161, 0.32)',
      lightMid: 'rgba(14, 165, 233, 0.12)',
      darkInner: 'rgba(186, 230, 253, 0.45)',
      darkMid: 'rgba(56, 189, 248, 0.16)',
    },
    render: renderWhiteDwarf,
  },
  'binary-star': {
    id: 'binary-star',
    label: 'Binary Star',
    sizePx: 36,
    coronaScale: 1.95,
    coronaColors: {
      lightInner: 'rgba(217, 119, 6, 0.32)',
      lightMid: 'rgba(79, 70, 229, 0.14)',
      darkInner: 'rgba(251, 191, 36, 0.42)',
      darkMid: 'rgba(99, 102, 241, 0.18)',
    },
    render: renderBinaryStar,
  },
  quasar: {
    id: 'quasar',
    label: 'Quasar Beacon',
    sizePx: 38,
    coronaScale: 2.0,
    coronaColors: {
      lightInner: 'rgba(109, 40, 217, 0.36)',
      lightMid: 'rgba(217, 119, 6, 0.15)',
      darkInner: 'rgba(167, 139, 250, 0.5)',
      darkMid: 'rgba(251, 191, 36, 0.18)',
    },
    render: renderQuasar,
  },
};

export function resolveStarType(star?: string): StarTypeDefinition {
  if (star && star in STAR_TYPES) {
    return STAR_TYPES[star as StarTypeId];
  }
  return STAR_TYPES[DEFAULT_STAR_TYPE];
}
