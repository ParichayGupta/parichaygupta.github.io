'use client';

import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-interactive="true"]';

const REST_ANGLE = -28; // poised up-left cursor silhouette at rest

/**
 * High-responsiveness GPU-only Spacecraft Cursor:
 * - Zero-lag 1:1 pointer coordinates on nose targeting pip (18, 5)
 * - Gentle aerodynamic wing bank on horizontal motion (clamped so it never flips upside down)
 * - Caches interactive target lookup cleanly without layout reads or SVG filter rasterization
 */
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
    let currentAngle = REST_ANGLE;
    let targetAngle = REST_ANGLE;
    let lastMoveTime = 0;
    let lastTargetEl: EventTarget | null = null;
    let isInteractive = false;
    let isPressed = false;
    let lastAppliedScale = 1;
    let visible = false;

    const renderTransform = () => {
      if (shipRef.current) {
        shipRef.current.style.transform = `translate3d(${cursorX - 18}px, ${cursorY - 5}px, 0) rotate(${currentAngle.toFixed(1)}deg)`;
        shipRef.current.style.opacity = visible ? '1' : '0';
      }
      if (spotRef.current) {
        spotRef.current.style.transform = `translate3d(${cursorX - 130}px, ${cursorY - 130}px, 0)`;
        spotRef.current.style.opacity = visible ? '0.46' : '0';
      }
      if (innerRef.current) {
        const scale = isPressed ? 0.9 : isInteractive ? 1.14 : 1;
        if (scale !== lastAppliedScale) {
          lastAppliedScale = scale;
          innerRef.current.style.transform = `scale(${scale})`;
        }
      }
    };

    const tickBank = (now: number) => {
      rafId = 0;
      // Gently glide back toward poised rest angle shortly after cursor stops
      if (now - lastMoveTime > 90) {
        targetAngle = REST_ANGLE;
      }

      currentAngle += (targetAngle - currentAngle) * 0.22;
      renderTransform();

      if (visible && Math.abs(targetAngle - currentAngle) > 0.35) {
        rafId = window.requestAnimationFrame(tickBank);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== '') return;
      visible = true;
      cursorX = e.clientX;
      cursorY = e.clientY;
      lastMoveTime = performance.now();

      if (prevX >= 0) {
        const dx = cursorX - prevX;
        const bank = Math.max(-22, Math.min(22, dx * 0.9));
        targetAngle = REST_ANGLE + bank;
      }
      prevX = cursorX;

      if (e.target !== lastTargetEl) {
        lastTargetEl = e.target;
        const el = e.target as Element | null;
        isInteractive = Boolean(el && el.closest(INTERACTIVE_SELECTOR));
      }

      // Immediate 1:1 coordinate update (zero rubber-band delay), with rAF handling smooth wing bank
      renderTransform();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tickBank);
      }
    };

    const onDown = () => {
      isPressed = true;
      renderTransform();
    };

    const onUp = () => {
      isPressed = false;
      renderTransform();
    };

    const onLeave = () => {
      visible = false;
      prevX = -200;
      lastTargetEl = null;
      renderTransform();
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
        style={{
          transform: 'translate3d(-280px, -280px, 0)',
          opacity: 0,
          contain: 'strict',
        }}
        className="pointer-events-none fixed top-0 left-0 z-30 h-[260px] w-[260px] rounded-full will-change-transform"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.12)_0%,rgba(91,75,255,0.08)_36%,rgba(56,189,248,0.04)_60%,transparent_76%)] dark:bg-[radial-gradient(circle,rgba(236,72,153,0.16)_0%,rgba(139,124,255,0.12)_38%,rgba(56,189,248,0.06)_62%,transparent_76%)]" />
      </div>

      {/* Zero-lag GPU-composited Spacecraft Cursor */}
      <div
        ref={shipRef}
        aria-hidden="true"
        style={{
          transform: `translate3d(-200px, -200px, 0) rotate(${REST_ANGLE}deg)`,
          transformOrigin: '18px 5px',
          opacity: 0,
          contain: 'layout style',
          backfaceVisibility: 'hidden',
        }}
        className="pointer-events-none fixed top-0 left-0 z-[100] h-9 w-9 will-change-transform"
      >
        <div
          ref={innerRef}
          style={{ transformOrigin: '18px 5px' }}
          className="h-full w-full transition-transform duration-100 ease-out"
        >
          <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none">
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

            <circle cx="18" cy="18" r="13" fill="#5b4bff" fillOpacity="0.12" />
            <path d="M15.4 26L18 34.2L20.6 26H15.4Z" fill="url(#ship-flame-grad)" />
            <path
              d="M18 11L29.5 24.5L22.5 23.2L18 26.5L13.5 23.2L6.5 24.5L18 11Z"
              fill="url(#ship-wing-grad)"
              stroke="#1e1b4b"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <path
              d="M18 5L22 18.5L20.2 26H15.8L14 18.5L18 5Z"
              fill="url(#ship-hull-grad)"
              stroke="#1e1b4b"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <ellipse cx="18" cy="14.5" rx="2.1" ry="3.8" fill="#38bdf8" stroke="#1e1b4b" strokeWidth="0.9" />
            <ellipse cx="17.4" cy="13.6" rx="0.7" ry="1.4" fill="#ffffff" fillOpacity="0.9" />
            <circle cx="18" cy="5" r="2.1" fill="#fbbf24" stroke="#1e1b4b" strokeWidth="0.9" />
          </svg>
        </div>
      </div>
    </>
  );
}
  