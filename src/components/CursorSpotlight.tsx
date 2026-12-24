'use client';

import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-interactive="true"]';

/**
 * Normalizes angle deltas across -180..+180 so the spacecraft banks smoothly without flipping.
 */
function lerpAngle(current: number, target: number, factor: number): number {
  let diff = ((target - current + 540) % 360) - 180;
  return current + diff * factor;
}

export function CursorSpotlight() {
  const spotRef = useRef<HTMLDivElement | null>(null);
  const shipRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !finePointer) return;

    setEnabled(true);
    document.documentElement.classList.add('has-spacecraft-cursor');

    let rafId = 0;
    let cursorX = -200;
    let cursorY = -200;
    let prevX = -200;
    let prevY = -200;
    let currentAngle = -35;
    let targetAngle = -35;
    let isInteractive = false;
    let isPressed = false;
    let visible = false;

    const apply = () => {
      rafId = 0;
      currentAngle = lerpAngle(currentAngle, targetAngle, 0.28);

      if (spotRef.current) {
        spotRef.current.style.transform = `translate3d(${cursorX - 220}px, ${cursorY - 220}px, 0)`;
        spotRef.current.style.opacity = visible ? '' : '0';
      }

      if (shipRef.current) {
        shipRef.current.style.transform = `translate3d(${cursorX - 18}px, ${cursorY - 5}px, 0) rotate(${currentAngle.toFixed(1)}deg)`;
        shipRef.current.style.opacity = visible ? '1' : '0';
      }

      if (innerRef.current) {
        const scale = isPressed ? 0.9 : isInteractive ? 1.16 : 1;
        innerRef.current.style.transform = `scale(${scale})`;
      }

      // Keep settling bank angle cleanly for a moment after pointer stops
      const diff = Math.abs(((targetAngle - currentAngle + 540) % 360) - 180);
      if (diff > 0.6 && visible) {
        rafId = window.requestAnimationFrame(apply);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(apply);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== '') return;
      visible = true;
      cursorX = e.clientX;
      cursorY = e.clientY;

      if (prevX >= 0) {
        const dx = cursorX - prevX;
        const dy = cursorY - prevY;
        const distSq = dx * dx + dy * dy;
        if (distSq > 9) {
          targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
          prevX = cursorX;
          prevY = cursorY;
        }
      } else {
        prevX = cursorX;
        prevY = cursorY;
      }

      const targetEl = e.target as Element | null;
      isInteractive = Boolean(targetEl && targetEl.closest(INTERACTIVE_SELECTOR));
      schedule();
    };

    const onDown = () => {
      isPressed = true;
      schedule();
    };

    const onUp = () => {
      isPressed = false;
      schedule();
    };

    const onLeave = () => {
      visible = false;
      schedule();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      document.documentElement.classList.remove('has-spacecraft-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={spotRef}
        aria-hidden="true"
        style={{ transform: 'translate3d(-400px, -400px, 0)', contain: 'layout style paint' }}
        className="pointer-events-none fixed top-0 left-0 z-30 h-[440px] w-[440px] rounded-full opacity-60 will-change-transform dark:opacity-50"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.14)_0%,rgba(91,75,255,0.10)_32%,rgba(56,189,248,0.06)_55%,rgba(251,191,36,0.03)_70%,transparent_78%)] dark:bg-[radial-gradient(circle,rgba(236,72,153,0.18)_0%,rgba(139,124,255,0.14)_34%,rgba(56,189,248,0.08)_58%,transparent_78%)]" />
      </div>

      {/* Precision Spacecraft Cursor (nose hotspot sits exactly at (18, 5) == clientX, clientY) */}
      <div
        ref={shipRef}
        aria-hidden="true"
        style={{
          transform: 'translate3d(-200px, -200px, 0) rotate(-35deg)',
          transformOrigin: '18px 5px',
          opacity: 0,
        }}
        className="pointer-events-none fixed top-0 left-0 z-[100] h-9 w-9 will-change-transform"
      >
        <div
          ref={innerRef}
          style={{ transformOrigin: '18px 5px' }}
          className="h-full w-full transition-transform duration-150"
        >
          <svg
            viewBox="0 0 36 36"
            className="h-9 w-9 drop-shadow-[0_2px_6px_rgba(91,75,255,0.55)]"
            fill="none"
          >
            <defs>
              <linearGradient id="ship-hull-grad" x1="18" y1="5" x2="18" y2="27" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#e0e7ff" />
                <stop offset="100%" stopColor="#5b4bff" />
              </linearGradient>
              <linearGradient id="ship-wing-grad" x1="6" y1="16" x2="30" y2="26" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#8b7cff" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
              <linearGradient id="ship-flame-grad" x1="18" y1="26" x2="18" y2="35" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="45%" stopColor="#ff6b4a" />
                <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Pulsing Ion Plasma Thruster Flame */}
            <g className="spacecraft-thruster">
              <path
                d="M15.4 26L18 34.5L20.6 26H15.4Z"
                fill="url(#ship-flame-grad)"
              />
            </g>

            {/* Delta Starfighter Wings */}
            <path
              d="M18 11L29.5 24.5L22.5 23.2L18 26.5L13.5 23.2L6.5 24.5L18 11Z"
              fill="url(#ship-wing-grad)"
              stroke="#1e1b4b"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />

            {/* Main Spacecraft Fuselage */}
            <path
              d="M18 5L22 18.5L20.2 26H15.8L14 18.5L18 5Z"
              fill="url(#ship-hull-grad)"
              stroke="#1e1b4b"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />

            {/* Glowing Canopy Viewport */}
            <ellipse cx="18" cy="14.5" rx="2.1" ry="3.8" fill="#38bdf8" stroke="#1e1b4b" strokeWidth="0.9" />
            <ellipse cx="17.4" cy="13.6" rx="0.7" ry="1.4" fill="#ffffff" fillOpacity="0.9" />

            {/* Nose Navigation Targeting Beacon right at exact pointer hotspot (18, 5) */}
            <circle cx="18" cy="5" r="2.1" fill="#fbbf24" stroke="#1e1b4b" strokeWidth="0.9" />
          </svg>
        </div>
      </div>
    </>
  );
}
