'use client';

interface SpriteProps {
  className?: string;
}

/** 19x17 crisp pixel portrait emblem matching the top-left header mark */
export function PixelPortrait({ className = 'h-5 w-5' }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 19 17"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="0" width="7" height="1" fill="var(--q-ink)" />
      <rect x="4" y="1" width="11" height="1" fill="var(--q-ink)" />
      <rect x="3" y="2" width="13" height="1" fill="var(--q-ink)" />
      <rect x="2" y="3" width="15" height="1" fill="var(--q-ink)" />
      <rect x="2" y="4" width="4" height="1" fill="var(--q-ink)" />
      <rect x="6" y="4" width="8" height="1" fill="#F4B894" />
      <rect x="14" y="4" width="3" height="1" fill="var(--q-ink)" />
      <rect x="2" y="5" width="3" height="2" fill="var(--q-ink)" />
      <rect x="5" y="5" width="10" height="2" fill="#FFFFFF" />
      <rect x="15" y="5" width="2" height="2" fill="var(--q-ink)" />
      {/* eyes & glasses bridge */}
      <rect x="2" y="7" width="2" height="3" fill="var(--q-ink)" />
      <rect x="4" y="7" width="11" height="3" fill="#FFFFFF" />
      <rect x="6" y="7" width="2" height="2" fill="var(--q-ink)" />
      <rect x="11" y="7" width="2" height="2" fill="var(--q-ink)" />
      <rect x="15" y="7" width="2" height="3" fill="var(--q-ink)" />
      {/* warm cheek highlight + smile */}
      <rect x="5" y="10" width="2" height="1" fill="#F4A07B" />
      <rect x="12" y="10" width="2" height="1" fill="#F4A07B" />
      <rect x="3" y="10" width="2" height="2" fill="var(--q-ink)" />
      <rect x="5" y="10" width="9" height="3" fill="#FFFFFF" />
      <rect x="7" y="11" width="5" height="1" fill="var(--q-ink)" />
      <rect x="14" y="10" width="2" height="2" fill="var(--q-ink)" />
      {/* chin & collar */}
      <rect x="4" y="12" width="2" height="2" fill="var(--q-ink)" />
      <rect x="13" y="12" width="2" height="2" fill="var(--q-ink)" />
      <rect x="6" y="13" width="7" height="1" fill="var(--q-ink)" />
      <rect x="5" y="14" width="9" height="2" fill="var(--q-blue)" />
      <rect x="3" y="15" width="13" height="2" fill="var(--q-ink)" />
      <rect x="6" y="15" width="7" height="2" fill="var(--q-card)" />
    </svg>
  );
}

/** 11x10 pixel waving hand beside the greeting eyebrow */
export function PixelWaveHand({ className = 'h-4 w-4' }: SpriteProps) {
  return (
    <svg viewBox="0 0 11 10" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="3" y="0" width="1" height="4" fill="var(--q-ink)" />
      <rect x="5" y="0" width="1" height="4" fill="var(--q-ink)" />
      <rect x="7" y="1" width="1" height="3" fill="var(--q-ink)" />
      <rect x="1" y="2" width="1" height="4" fill="var(--q-ink)" />
      <rect x="2" y="4" width="7" height="4" fill="var(--q-card)" />
      <rect x="1" y="4" width="1" height="4" fill="var(--q-ink)" />
      <rect x="9" y="3" width="1" height="5" fill="var(--q-ink)" />
      <rect x="2" y="8" width="7" height="1" fill="var(--q-ink)" />
      <rect x="3" y="9" width="5" height="1" fill="var(--q-ink)" />
    </svg>
  );
}

/** 11x10 pixel clock/pulse icon for NOW section */
export function PixelNowIcon({ className = 'h-4 w-4' }: SpriteProps) {
  return (
    <svg viewBox="0 0 11 10" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="1" y="0" width="9" height="1" fill="var(--q-ink)" />
      <rect x="2" y="1" width="7" height="8" fill="var(--q-card)" />
      <rect x="1" y="1" width="1" height="8" fill="var(--q-ink)" />
      <rect x="9" y="1" width="1" height="8" fill="var(--q-ink)" />
      <rect x="3" y="1" width="5" height="2" fill="var(--q-terra)" />
      <rect x="5" y="4" width="1" height="2" fill="var(--q-ink)" />
      <rect x="6" y="5" width="2" height="1" fill="var(--q-ink)" />
      <rect x="1" y="9" width="9" height="1" fill="var(--q-ink)" />
    </svg>
  );
}

/** 11x10 pixel briefcase icon for WORK/EXPERIENCE */
export function PixelBriefcase({ className = 'h-4 w-4' }: SpriteProps) {
  return (
    <svg viewBox="0 0 11 10" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="3" y="1" width="5" height="1" fill="var(--q-ink)" />
      <rect x="3" y="2" width="1" height="1" fill="var(--q-ink)" />
      <rect x="7" y="2" width="1" height="1" fill="var(--q-ink)" />
      <rect x="0" y="3" width="11" height="1" fill="var(--q-ink)" />
      <rect x="1" y="4" width="9" height="4" fill="var(--q-card)" />
      <rect x="0" y="4" width="1" height="5" fill="var(--q-ink)" />
      <rect x="10" y="4" width="1" height="5" fill="var(--q-ink)" />
      <rect x="0" y="6" width="11" height="1" fill="var(--q-ink)" />
      <rect x="5" y="5" width="1" height="2" fill="var(--q-terra)" />
      <rect x="0" y="8" width="11" height="1" fill="var(--q-ink)" />
    </svg>
  );
}

/** 11x10 pixel trophy/spark for SKILLS / RECOGNITION */
export function PixelTrophy({ className = 'h-4 w-4' }: SpriteProps) {
  return (
    <svg viewBox="0 0 11 10" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="1" width="7" height="1" fill="var(--q-ink)" />
      <rect x="3" y="2" width="5" height="3" fill="var(--q-card)" />
      <rect x="2" y="2" width="1" height="3" fill="var(--q-ink)" />
      <rect x="8" y="2" width="1" height="3" fill="var(--q-ink)" />
      <rect x="0" y="2" width="2" height="1" fill="var(--q-ink)" />
      <rect x="9" y="2" width="2" height="1" fill="var(--q-ink)" />
      <rect x="4" y="2" width="3" height="2" fill="var(--q-blue)" />
      <rect x="3" y="5" width="5" height="1" fill="var(--q-ink)" />
      <rect x="5" y="6" width="1" height="2" fill="var(--q-ink)" />
      <rect x="3" y="8" width="5" height="1" fill="var(--q-ink)" />
    </svg>
  );
}

/** 7x6 pixel heart for the colophon footer */
export function PixelHeart({ className = 'h-3 w-3.5' }: SpriteProps) {
  return (
    <svg viewBox="0 0 7 6" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="1" y="0" width="2" height="1" fill="var(--q-terra)" />
      <rect x="4" y="0" width="2" height="1" fill="var(--q-terra)" />
      <rect x="0" y="1" width="7" height="2" fill="var(--q-terra)" />
      <rect x="1" y="3" width="5" height="1" fill="var(--q-terra)" />
      <rect x="2" y="4" width="3" height="1" fill="var(--q-terra)" />
      <rect x="3" y="5" width="1" height="1" fill="var(--q-terra)" />
    </svg>
  );
}

/** Crisp horizontal masking-tape pixel graphic for top of paper cards */
export function PixelTape({ className = 'h-3 w-11' }: SpriteProps) {
  return (
    <svg viewBox="0 0 22 6" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="1" y="0" width="20" height="6" fill="var(--q-card)" fillOpacity="0.92" />
      <rect x="1" y="0" width="20" height="1" fill="var(--q-ink)" />
      <rect x="1" y="5" width="20" height="1" fill="var(--q-ink)" />
      <rect x="0" y="1" width="1" height="1" fill="var(--q-ink)" />
      <rect x="1" y="2" width="1" height="2" fill="var(--q-ink)" />
      <rect x="0" y="4" width="1" height="1" fill="var(--q-ink)" />
      <rect x="21" y="1" width="1" height="1" fill="var(--q-ink)" />
      <rect x="20" y="2" width="1" height="2" fill="var(--q-ink)" />
      <rect x="21" y="4" width="1" height="1" fill="var(--q-ink)" />
      <rect x="3" y="2" width="16" height="1" fill="var(--q-grid)" />
    </svg>
  );
}

/** Crisp 11x10 pixel crescent moon for evening/night greeting & toggle */
export function PixelMoonIcon({ className = 'h-4 w-4' }: SpriteProps) {
  return (
    <svg viewBox="0 0 11 10" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="4" y="0" width="4" height="1" fill="var(--q-ink)" />
      <rect x="2" y="1" width="2" height="1" fill="var(--q-ink)" />
      <rect x="4" y="1" width="3" height="1" fill="var(--q-card)" />
      <rect x="7" y="1" width="1" height="1" fill="var(--q-ink)" />
      <rect x="1" y="2" width="1" height="6" fill="var(--q-ink)" />
      <rect x="2" y="2" width="3" height="6" fill="var(--q-card)" />
      <rect x="5" y="2" width="1" height="2" fill="var(--q-ink)" />
      <rect x="4" y="4" width="1" height="2" fill="var(--q-ink)" />
      <rect x="5" y="6" width="1" height="2" fill="var(--q-ink)" />
      <rect x="6" y="7" width="2" height="1" fill="var(--q-blue)" />
      <rect x="2" y="8" width="2" height="1" fill="var(--q-ink)" />
      <rect x="4" y="8" width="4" height="1" fill="var(--q-ink)" />
    </svg>
  );
}

/** Crisp 11x10 pixel sun for morning/afternoon greeting */
export function PixelSunIcon({ className = 'h-4 w-4' }: SpriteProps) {
  return (
    <svg viewBox="0 0 11 10" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="5" y="0" width="1" height="1" fill="var(--q-terra)" />
      <rect x="2" y="1" width="1" height="1" fill="var(--q-terra)" />
      <rect x="8" y="1" width="1" height="1" fill="var(--q-terra)" />
      <rect x="4" y="2" width="3" height="1" fill="var(--q-ink)" />
      <rect x="3" y="3" width="1" height="4" fill="var(--q-ink)" />
      <rect x="4" y="3" width="3" height="4" fill="#FBBF24" />
      <rect x="7" y="3" width="1" height="4" fill="var(--q-ink)" />
      <rect x="0" y="5" width="2" height="1" fill="var(--q-terra)" />
      <rect x="9" y="5" width="2" height="1" fill="var(--q-terra)" />
      <rect x="4" y="7" width="3" height="1" fill="var(--q-ink)" />
      <rect x="2" y="8" width="1" height="1" fill="var(--q-terra)" />
      <rect x="8" y="8" width="1" height="1" fill="var(--q-terra)" />
      <rect x="5" y="9" width="1" height="1" fill="var(--q-terra)" />
    </svg>
  );
}
