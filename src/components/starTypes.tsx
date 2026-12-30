'use client';

import type { ReactElement } from 'react';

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
  astro?: boolean;
  brightness?: number;
  spike?: boolean;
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
    astroInner: string;
    astroMid: string;
    astroOuter: string;
  };
  coronaScale: number;
  render: (props: StarRenderProps) => ReactElement;
}

// Offscreen-canvas glow sprite cache (no per-frame shadowBlur or blur filters)
const glowSpriteCache = new Map<string, string>();

/**
 * Generates and caches a crisp 2x high-DPI radial glow sprite on an offscreen canvas
 * once per (starType, theme/astro). Returns null during SSR.
 */
export function getCachedGlowSprite(
  type: StarTypeId,
  theme: 'light' | 'dark',
  astro = false
): string | null {
  if (typeof document === 'undefined') return null;
  if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return null;

  const mode = astro ? `astro-${theme}` : theme;
  const key = `${type}:${mode}`;
  const cached = glowSpriteCache.get(key);
  if (cached) return cached;

  const def = STAR_TYPES[type] ?? STAR_TYPES[DEFAULT_STAR_TYPE];
  const logicalSize = Math.round(def.sizePx * (astro ? Math.max(def.coronaScale, 2.35) : def.coronaScale));
  const pixelSize = logicalSize * 2; // 2x retina crispness

  const canvas = document.createElement('canvas');
  canvas.width = pixelSize;
  canvas.height = pixelSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const c = logicalSize;
  const r = logicalSize;
  const grad = ctx.createRadialGradient(c, c, astro ? r * 0.03 : r * 0.08, c, c, r);
  if (astro && theme === 'dark') {
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
    grad.addColorStop(0.14, def.coronaColors.astroInner);
    grad.addColorStop(0.42, def.coronaColors.astroMid);
    grad.addColorStop(0.74, def.coronaColors.astroOuter);
    grad.addColorStop(1, 'rgba(9, 7, 20, 0)');
  } else if (astro && theme === 'light') {
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.18, def.coronaColors.lightInner);
    grad.addColorStop(0.5, def.coronaColors.lightMid);
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  } else if (theme === 'light') {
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
  opacity = 1,
}: {
  spriteUrl: string | null;
  diameter: number;
  opacity?: number;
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
      style={{ width: `${diameter}px`, height: `${diameter}px`, opacity }}
      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none"
    />
  );
}

/**
 * Telescope diffraction spikes reserved exclusively for the brightest hub stars.
 */
function DiffractionSpikes({
  color,
  coreColor = '#ffffff',
  sizePx,
  uid,
}: {
  color: string;
  coreColor?: string;
  sizePx: number;
  uid: string;
}) {
  const span = Math.round(sizePx * 1.95);
  return (
    <svg
      viewBox="0 0 100 100"
      width={span}
      height={span}
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 overflow-visible"
    >
      <defs>
        <linearGradient id={`spike-h-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="36%" stopColor={color} stopOpacity="0.68" />
          <stop offset="50%" stopColor={coreColor} stopOpacity="0.98" />
          <stop offset="64%" stopColor={color} stopOpacity="0.68" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`spike-v-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="36%" stopColor={color} stopOpacity="0.68" />
          <stop offset="50%" stopColor={coreColor} stopOpacity="0.98" />
          <stop offset="64%" stopColor={color} stopOpacity="0.68" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Crisp 4-point primary telescope spider vanes */}
      <polygon points="0,50 48,48.6 100,50 48,51.4" fill={`url(#spike-h-${uid})`} />
      <polygon points="50,0 51.4,48 50,100 48.6,48" fill={`url(#spike-v-${uid})`} />
      {/* Subtle diagonal glint */}
      <g opacity="0.34" transform="rotate(45 50 50)">
        <polygon points="22,50 49,49.3 78,50 49,50.7" fill={`url(#spike-h-${uid})`} />
        <polygon points="50,22 50.7,49 50,78 49.3,49" fill={`url(#spike-v-${uid})`} />
      </g>
    </svg>
  );
}

/**
 * Emerald Pulsar: tiny green-white core, two opposite sweeping beams, rhythmic pulse rings.
 */
export function renderEmeraldPulsar({
  theme,
  reduced,
  spriteUrl,
  sizePx,
  astro = false,
  brightness = 1,
  spike = false,
}: StarRenderProps) {
  const uid = `${theme}-${astro ? 'astro' : 'ui'}`;
  const isLight = theme === 'light';
  const beamStroke = isLight ? '#047857' : '#6ee7b7';
  const ringStroke = isLight ? '#059669' : '#34d399';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona
        spriteUrl={spriteUrl}
        diameter={Math.round(sizePx * (astro ? 2.45 : 1.9))}
        opacity={brightness}
      />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`ep-core-${uid}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="32%" stopColor="#d1fae5" />
            <stop offset="68%" stopColor={astro ? '#34d399' : '#059669'} />
            <stop
              offset="100%"
              stopColor={astro ? '#059669' : isLight ? '#022c22' : '#064e3b'}
              stopOpacity={astro ? 0 : 1}
            />
          </radialGradient>
          <linearGradient id={`ep-beam-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={beamStroke} stopOpacity="0" />
            <stop offset="42%" stopColor="#a7f3d0" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="58%" stopColor="#a7f3d0" stopOpacity="0.88" />
            <stop offset="100%" stopColor={beamStroke} stopOpacity="0" />
          </linearGradient>
        </defs>

        <circle
          cx="32"
          cy="32"
          r="20"
          stroke={ringStroke}
          strokeWidth={isLight ? '1.8' : astro ? '1' : '1.4'}
          strokeOpacity={astro ? 0.5 * brightness : 0.7}
          className={reduced ? '' : 'animate-star-pulse-a'}
        />
        <circle
          cx="32"
          cy="32"
          r="20"
          stroke={ringStroke}
          strokeWidth={isLight ? '1.5' : astro ? '0.85' : '1.1'}
          strokeOpacity={astro ? 0.36 * brightness : 0.55}
          className={reduced ? '' : 'animate-star-pulse-b'}
        />

        <g className={reduced ? '' : 'animate-star-beam'}>
          <polygon
            points="32,29.5 1,24.5 1,39.5 32,34.5"
            fill={`url(#ep-beam-${uid})`}
            opacity={astro ? 0.75 * brightness : 0.88}
          />
          <polygon
            points="32,29.5 63,24.5 63,39.5 32,34.5"
            fill={`url(#ep-beam-${uid})`}
            opacity={astro ? 0.75 * brightness : 0.88}
          />
        </g>

        <circle
          cx="32"
          cy="32"
          r={astro ? '10.5' : '7.2'}
          fill={`url(#ep-core-${uid})`}
          stroke={isLight ? '#065f46' : astro ? 'none' : '#047857'}
          strokeWidth={isLight ? (astro ? '1.1' : '1.6') : astro ? '0' : '1'}
        />
        <circle cx="32" cy="32" r={astro ? '3.4' : '2.6'} fill="#ffffff" />
      </svg>
      {spike && (
        <DiffractionSpikes
          color={isLight ? '#059669' : '#34d399'}
          coreColor={isLight ? '#ecfdf5' : '#ffffff'}
          sizePx={sizePx}
          uid={`ep-${uid}`}
        />
      )}
    </span>
  );
}

/**
 * Blue Giant: large sphere, white-hot center fading into cobalt & azure bloom.
 */
export function renderBlueGiant({
  theme,
  reduced,
  spriteUrl,
  sizePx,
  astro = false,
  brightness = 1,
  spike = false,
}: StarRenderProps) {
  const uid = `${theme}-${astro ? 'astro' : 'ui'}`;
  const isLight = theme === 'light';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona
        spriteUrl={spriteUrl}
        diameter={Math.round(sizePx * (astro ? 2.6 : 2.1))}
        opacity={brightness}
      />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`bg-sphere-${uid}`} cx={astro ? '50%' : '38%'} cy={astro ? '50%' : '35%'} r="58%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor="#e0f2fe" />
            <stop offset="60%" stopColor={isLight ? '#0284c7' : '#38bdf8'} />
            <stop offset="86%" stopColor={isLight ? '#1e40af' : '#2563eb'} />
            <stop
              offset="100%"
              stopColor={isLight ? '#1e3a8a' : astro ? '#1d4ed8' : '#1e1b4b'}
              stopOpacity={astro && !isLight ? 0 : 1}
            />
          </radialGradient>
          <clipPath id={`bg-clip-${uid}`}>
            <circle cx="32" cy="32" r="22" />
          </clipPath>
        </defs>

        <circle
          cx="32"
          cy="32"
          r="22"
          fill={`url(#bg-sphere-${uid})`}
          stroke={isLight ? '#1e3a8a' : astro ? 'none' : '#1d4ed8'}
          strokeWidth={isLight ? (astro ? '1.1' : '1.8') : astro ? '0' : '1.1'}
        />

        <g clipPath={`url(#bg-clip-${uid})`} className={reduced ? '' : 'animate-star-plasma'}>
          <circle cx="24" cy="22" r="4.5" fill="#ffffff" fillOpacity={astro ? '0.18' : '0.22'} />
          <circle cx="40" cy="26" r="5" fill="#0f172a" fillOpacity={astro ? '0.1' : '0.18'} />
          <circle cx="27" cy="40" r="5.5" fill="#0f172a" fillOpacity={astro ? '0.12' : '0.22'} />
          <circle cx="41" cy="41" r="3.6" fill="#bae6fd" fillOpacity="0.22" />
        </g>

        <circle cx={astro ? 32 : 28} cy={astro ? 32 : 27} r={astro ? 7 : 5.5} fill="#ffffff" fillOpacity="0.88" />
      </svg>
      {spike && (
        <DiffractionSpikes
          color={isLight ? '#0284c7' : '#38bdf8'}
          coreColor={isLight ? '#f0f9ff' : '#ffffff'}
          sizePx={sizePx}
          uid={`bg-${uid}`}
        />
      )}
    </span>
  );
}

/**
 * Nova: white flash core, ragged expanding gas shell, ejected radial streaks.
 */
export function renderNova({
  theme,
  reduced,
  spriteUrl,
  sizePx,
  astro = false,
  brightness = 1,
  spike = false,
}: StarRenderProps) {
  const uid = `${theme}-${astro ? 'astro' : 'ui'}`;
  const isLight = theme === 'light';
  const rim = isLight ? '#831843' : '#a21caf';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona
        spriteUrl={spriteUrl}
        diameter={Math.round(sizePx * (astro ? 2.5 : 1.95))}
        opacity={brightness}
      />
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
            <stop offset="30%" stopColor="#fbcfe8" />
            <stop offset="68%" stopColor={isLight ? '#db2777' : '#ec4899'} />
            <stop offset="100%" stopColor={isLight ? '#9d174d' : astro ? '#be185d' : rim} stopOpacity={astro && !isLight ? 0 : 1} />
          </radialGradient>
        </defs>

        <g className={reduced ? '' : 'animate-star-nova'}>
          <path
            d="M32 6L36 19L49 11L41 24L57 24L44 32L56 42L41 40L44 55L33 44L25 57L24 42L10 47L20 35L7 28L21 24L13 11L27 19Z"
            fill={`url(#nv-shell-${uid})`}
            stroke={isLight ? '#9d174d' : astro ? 'none' : rim}
            strokeWidth={isLight ? (astro ? '0.9' : '1.5') : astro ? '0' : '0.9'}
            strokeLinejoin="round"
            opacity={astro ? 0.88 * brightness : 1}
          />
          <g
            stroke={isLight ? '#be185d' : '#f9a8d4'}
            strokeWidth={astro ? '1.2' : '1.6'}
            strokeLinecap="round"
            opacity={astro ? 0.72 * brightness : 1}
          >
            <line x1="32" y1="2" x2="32" y2="10" />
            <line x1="56" y1="12" x2="49" y2="18" />
            <line x1="60" y1="36" x2="52" y2="35" />
            <line x1="8" y1="50" x2="15" y2="44" />
            <line x1="6" y1="20" x2="13" y2="23" />
          </g>
        </g>

        <circle
          cx="32"
          cy="32"
          r={astro ? '7.8' : '6.8'}
          fill="#ffffff"
          stroke={isLight ? '#9d174d' : astro ? 'none' : '#f472b6'}
          strokeWidth={isLight ? '1' : astro ? '0' : '1.2'}
        />
        <circle cx="32" cy="32" r="3.6" fill="#ffffff" />
      </svg>
      {spike && (
        <DiffractionSpikes
          color={isLight ? '#db2777' : '#ec4899'}
          coreColor={isLight ? '#fdf2f8' : '#ffffff'}
          sizePx={sizePx}
          uid={`nv-${uid}`}
        />
      )}
    </span>
  );
}

/**
 * Solar Core: white-yellow center, churning amber-gold plasma layers, looping solar flares.
 */
export function renderSolarCore({
  theme,
  reduced,
  spriteUrl,
  sizePx,
  astro = false,
  brightness = 1,
  spike = false,
}: StarRenderProps) {
  const uid = `${theme}-${astro ? 'astro' : 'ui'}`;
  const isLight = theme === 'light';
  const limbRim = isLight ? '#9a3412' : '#ea580c';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona
        spriteUrl={spriteUrl}
        diameter={Math.round(sizePx * (astro ? 2.5 : 1.95))}
        opacity={brightness}
      />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`sc-core-${uid}`} cx={astro ? '50%' : '44%'} cy={astro ? '50%' : '42%'} r="58%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor="#fef08a" />
            <stop offset="65%" stopColor="#fb923c" />
            <stop offset="88%" stopColor={isLight ? '#c2410c' : astro ? '#f59e0b' : '#ea580c'} />
            <stop offset="100%" stopColor={limbRim} stopOpacity={astro && !isLight ? 0 : 1} />
          </radialGradient>
        </defs>

        <g className={reduced ? '' : 'animate-star-plasma'} opacity={astro ? 0.82 * brightness : 1}>
          <path
            d="M18 19C11 10 21 4 29 14"
            stroke={isLight ? '#c2410c' : '#fb923c'}
            strokeWidth={astro ? '1.8' : '2.2'}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M46 45C54 53 43 60 35 49"
            stroke={isLight ? '#ea580c' : '#fbbf24'}
            strokeWidth={astro ? '1.6' : '2'}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M47 21C55 15 58 26 48 31"
            stroke={isLight ? '#9a3412' : '#f97316'}
            strokeWidth={astro ? '1.5' : '1.8'}
            strokeLinecap="round"
            fill="none"
          />
        </g>

        <circle
          cx="32"
          cy="32"
          r="17"
          fill={`url(#sc-core-${uid})`}
          stroke={isLight ? limbRim : astro ? 'none' : limbRim}
          strokeWidth={isLight ? (astro ? '1.1' : '1.7') : astro ? '0' : '1.1'}
        />

        <circle cx={astro ? 32 : 30} cy={astro ? 32 : 30} r="9" fill="#fef08a" fillOpacity="0.72" />
        <circle cx={astro ? 32 : 30} cy={astro ? 32 : 30} r="5" fill="#ffffff" fillOpacity="0.96" />
      </svg>
      {spike && (
        <DiffractionSpikes
          color={isLight ? '#ea580c' : '#fbbf24'}
          coreColor={isLight ? '#fffbeb' : '#ffffff'}
          sizePx={sizePx}
          uid={`sc-${uid}`}
        />
      )}
    </span>
  );
}

/**
 * Red Supergiant: deep crimson-vermilion sphere with cool starspots & convective cells.
 */
export function renderRedSupergiant({
  theme,
  reduced,
  spriteUrl,
  sizePx,
  astro = false,
  brightness = 1,
  spike = false,
}: StarRenderProps) {
  const uid = `${theme}-${astro ? 'astro' : 'ui'}`;
  const isLight = !astro && theme === 'light';
  const edge = isLight ? '#450a0a' : '#7f1d1d';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona spriteUrl={spriteUrl} diameter={Math.round(sizePx * 2.0)} opacity={brightness} />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`rs-body-${uid}`} cx="44%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="32%" stopColor="#f97316" />
            <stop offset="70%" stopColor={isLight ? '#dc2626' : '#ef4444'} />
            <stop offset="100%" stopColor={edge} stopOpacity={astro ? 0 : 1} />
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
          stroke={astro ? 'none' : edge}
          strokeWidth={astro ? '0' : isLight ? '1.8' : '1.2'}
        />

        <g clipPath={`url(#rs-clip-${uid})`} className={reduced ? '' : 'animate-star-plasma'}>
          <circle cx="24" cy="24" r="5" fill="#fed7aa" fillOpacity="0.28" />
          <circle cx="41" cy="28" r="3.4" fill="#450a0a" fillOpacity="0.55" />
          <circle cx="26" cy="40" r="2.8" fill="#450a0a" fillOpacity="0.5" />
          <circle cx="38" cy="42" r="4.5" fill="#fb923c" fillOpacity="0.25" />
        </g>
      </svg>
      {spike && <DiffractionSpikes color="#ef4444" sizePx={sizePx} uid={`rs-${uid}`} />}
    </span>
  );
}

/**
 * White Dwarf: compact high-density blue-white core encircled by a glowing planetary nebula ring.
 */
export function renderWhiteDwarf({
  theme,
  reduced,
  spriteUrl,
  sizePx,
  astro = false,
  brightness = 1,
  spike = false,
}: StarRenderProps) {
  const uid = `${theme}-${astro ? 'astro' : 'ui'}`;
  const isLight = !astro && theme === 'light';
  const rim = isLight ? '#0c4a6e' : '#0284c7';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona spriteUrl={spriteUrl} diameter={Math.round(sizePx * 2.1)} opacity={brightness} />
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
            <stop offset="100%" stopColor={rim} stopOpacity={astro ? 0 : 1} />
          </radialGradient>
        </defs>

        <polygon
          points="32,7 53,19 53,45 32,57 11,45 11,19"
          stroke={isLight ? '#0369a1' : '#7dd3fc'}
          strokeWidth={isLight ? '1.8' : '1.4'}
          strokeOpacity="0.72"
          fill={isLight ? '#0284c7' : '#38bdf8'}
          fillOpacity="0.12"
          className={reduced ? '' : 'animate-star-plasma'}
        />

        <circle
          cx="32"
          cy="32"
          r="9.5"
          fill={`url(#wd-core-${uid})`}
          stroke={astro ? 'none' : rim}
          strokeWidth={astro ? '0' : isLight ? '1.6' : '1.1'}
        />
        <path
          d="M32 16L33.8 30.2L48 32L33.8 33.8L32 48L30.2 33.8L16 32L30.2 30.2Z"
          fill="#ffffff"
          fillOpacity="0.92"
        />
      </svg>
      {spike && <DiffractionSpikes color="#bae6fd" sizePx={sizePx} uid={`wd-${uid}`} />}
    </span>
  );
}

/**
 * Binary Star: twin orbiting companion stars linked by a curved golden plasma stream.
 */
export function renderBinaryStar({
  theme,
  reduced,
  spriteUrl,
  sizePx,
  astro = false,
  brightness = 1,
  spike = false,
}: StarRenderProps) {
  const uid = `${theme}-${astro ? 'astro' : 'ui'}`;
  const isLight = !astro && theme === 'light';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona spriteUrl={spriteUrl} diameter={Math.round(sizePx * 1.95)} opacity={brightness} />
      <svg
        viewBox="0 0 64 64"
        width={sizePx}
        height={sizePx}
        fill="none"
        aria-hidden="true"
        className="relative z-10 overflow-visible"
      >
        <defs>
          <radialGradient id={`bn-a-${uid}`} cx="42%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor={isLight ? '#9a3412' : '#ea580c'} stopOpacity={astro ? 0 : 1} />
          </radialGradient>
          <radialGradient id={`bn-b-${uid}`} cx="42%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor={isLight ? '#312e81' : '#4f46e5'} stopOpacity={astro ? 0 : 1} />
          </radialGradient>
        </defs>

        <g className={reduced ? '' : 'animate-star-binary'}>
          <circle
            cx="32"
            cy="32"
            r="16"
            stroke={isLight ? '#9a3412' : '#fbbf24'}
            strokeWidth="1.2"
            strokeDasharray="3 3"
            strokeOpacity="0.65"
          />
          <path
            d="M20 26C29 22 36 41 45 37"
            stroke={isLight ? '#d97706' : '#fde047'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.8"
          />
          <circle
            cx="20"
            cy="26"
            r="9.5"
            fill={`url(#bn-a-${uid})`}
            stroke={astro ? 'none' : isLight ? '#7c2d12' : '#ea580c'}
            strokeWidth={astro ? '0' : isLight ? '1.6' : '1'}
          />
          <circle
            cx="45"
            cy="37"
            r="7.2"
            fill={`url(#bn-b-${uid})`}
            stroke={astro ? 'none' : isLight ? '#1e1b4b' : '#38bdf8'}
            strokeWidth={astro ? '0' : isLight ? '1.5' : '1'}
          />
        </g>
      </svg>
      {spike && <DiffractionSpikes color="#fbbf24" sizePx={sizePx} uid={`bn-${uid}`} />}
    </span>
  );
}

/**
 * Quasar: blazing violet-white core surrounded by tilted accretion ring and polar relativistic jets.
 */
export function renderQuasar({
  theme,
  reduced,
  spriteUrl,
  sizePx,
  astro = false,
  brightness = 1,
  spike = false,
}: StarRenderProps) {
  const uid = `${theme}-${astro ? 'astro' : 'ui'}`;
  const isLight = theme === 'light';
  const jetColor = isLight ? '#5b4bff' : '#c4b5fd';

  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      <CachedCorona
        spriteUrl={spriteUrl}
        diameter={Math.round(sizePx * (astro ? 2.5 : 2.0))}
        opacity={brightness}
      />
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
            <stop offset="42%" stopColor={astro ? '#c7d2fe' : '#fde047'} />
            <stop offset="100%" stopColor={isLight ? '#4338ca' : astro ? '#5b4bff' : '#7c3aed'} stopOpacity={astro && !isLight ? 0 : 1} />
          </radialGradient>
        </defs>

        <polygon
          points="32,32 28.5,2 35.5,2"
          fill={jetColor}
          fillOpacity={astro ? 0.68 * brightness : 0.82}
        />
        <polygon
          points="32,32 28.5,62 35.5,62"
          fill={jetColor}
          fillOpacity={astro ? 0.68 * brightness : 0.82}
        />

        <ellipse
          cx="32"
          cy="32"
          rx="23"
          ry="7.5"
          transform="rotate(-18 32 32)"
          stroke={isLight ? '#4f46e5' : astro ? '#8b7cff' : '#fbbf24'}
          strokeWidth={astro ? '1.6' : isLight ? '2.4' : '2'}
          strokeOpacity={astro ? 0.85 * brightness : 1}
          className={reduced ? '' : 'animate-star-nova'}
        />

        <circle
          cx="32"
          cy="32"
          r={astro ? '10' : '9'}
          fill={`url(#qs-core-${uid})`}
          stroke={isLight ? '#3730a3' : astro ? 'none' : '#a78bfa'}
          strokeWidth={isLight ? (astro ? '1' : '1.6') : astro ? '0' : '1.1'}
        />
        <circle cx="32" cy="32" r="3.6" fill="#ffffff" />
      </svg>
      {spike && (
        <DiffractionSpikes
          color={isLight ? '#4f46e5' : '#8b7cff'}
          coreColor={isLight ? '#eef2ff' : '#ffffff'}
          sizePx={sizePx}
          uid={`qs-${uid}`}
        />
      )}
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
      astroInner: 'rgba(110, 231, 183, 0.62)',
      astroMid: 'rgba(16, 185, 129, 0.25)',
      astroOuter: 'rgba(5, 150, 105, 0.08)',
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
      astroInner: 'rgba(125, 211, 252, 0.68)',
      astroMid: 'rgba(56, 189, 248, 0.28)',
      astroOuter: 'rgba(37, 99, 235, 0.09)',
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
      astroInner: 'rgba(249, 168, 212, 0.66)',
      astroMid: 'rgba(236, 72, 153, 0.28)',
      astroOuter: 'rgba(190, 24, 93, 0.09)',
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
      astroInner: 'rgba(253, 224, 71, 0.66)',
      astroMid: 'rgba(251, 146, 60, 0.28)',
      astroOuter: 'rgba(234, 88, 12, 0.09)',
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
      astroInner: 'rgba(252, 165, 165, 0.6)',
      astroMid: 'rgba(239, 68, 68, 0.25)',
      astroOuter: 'rgba(153, 27, 27, 0.08)',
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
      astroInner: 'rgba(224, 242, 254, 0.64)',
      astroMid: 'rgba(125, 211, 252, 0.24)',
      astroOuter: 'rgba(56, 189, 248, 0.07)',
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
      astroInner: 'rgba(253, 230, 138, 0.58)',
      astroMid: 'rgba(99, 102, 241, 0.24)',
      astroOuter: 'rgba(67, 56, 202, 0.08)',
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
      astroInner: 'rgba(199, 210, 254, 0.66)',
      astroMid: 'rgba(91, 75, 255, 0.3)',
      astroOuter: 'rgba(91, 75, 255, 0.09)',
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
