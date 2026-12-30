'use client';

import {
  useEffect,
  useMemo,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';

type LetterPhase = 'intro' | 'home' | 'floating' | 'returning';

interface PointerSample {
  x: number;
  y: number;
  t: number;
}

interface LetterPhysics {
  phase: LetterPhase;
  x: number;
  y: number;
  rotate: number;
  vx: number;
  vy: number;
  vr: number;
  opacity: number;
  floatStart: number;
  introStart: number;
  introDelay: number;
  bobSeed: number;
  bobFreq: number;
  driftFreqX: number;
  driftAmpX: number;
  driftAmpY: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

interface TextScatterProps {
  text: string;
  className?: string;
}

const FLOAT_DURATION_MS = 5000;
const INTRO_SPRING_STIFFNESS = 145;
const INTRO_SPRING_DAMPING = 17.5;
const RETURN_SPRING_STIFFNESS = 58;
const RETURN_SPRING_DAMPING = 10.5;
const SPACE_COAST_DRAG = 1.65; // quick push -> long smooth zero-G coasting
const TRAIL_FRACTIONS = [0.28, 0.56, 0.8] as const;
const TRAIL_COLORS = ['#fbbf24', '#38bdf8', '#ec4899'] as const;

function seededValue(seed: number, min: number, max: number): number {
  let s = ((seed + 101) * 9301 + 49297) % 233280;
  s = (s * 9301 + 49297) % 233280;
  return min + (s / 233280) * (max - min);
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

/**
 * Hero name animation:
 * - On load, letters fly in from scattered points and spring into alignment.
 * - On hover, each letter independently drifts in the SAME direction as cursor velocity
 *   (~30px slow at 0.1 px/ms up to ~350px fast at 2.5+ px/ms, clamped inside the viewport),
 *   coasting continuously in zero gravity for 5s before gliding home on a soft spring.
 * - Fixed outer wrappers act as hover targets; only pointer-events-none inner glyphs move.
 * - Zero React re-renders on pointer movement (direct DOM updates in rAF).
 */
export function TextScatter({ text, className = '' }: TextScatterProps) {
  const glyphRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const wrapperRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const trailRefs = useRef<Array<Array<HTMLSpanElement | null>>>([]);
  const physicsRef = useRef<LetterPhysics[]>([]);
  const lastPhaseRef = useRef<Array<LetterPhase | undefined>>([]);
  const reducedRef = useRef(false);

  // Rolling pointer sample window for accurate px/ms speed & direction
  const samplesRef = useRef<PointerSample[]>([]);
  const rafRef = useRef<number>(0);

  const words = useMemo(() => {
    const groups: Array<{ word: string; items: Array<{ ch: string; idx: number }> }> = [];
    let cursor = 0;
    for (const part of text.split(' ')) {
      const items: Array<{ ch: string; idx: number }> = [];
      for (const ch of part) {
        items.push({ ch, idx: cursor });
        cursor += 1;
      }
      groups.push({ word: part, items });
    }
    return groups;
  }, [text]);

  const totalLetters = useMemo(
    () => words.reduce((acc, w) => acc + w.items.length, 0),
    [words]
  );

  const applyLetterDom = (
    idx: number,
    p: LetterPhysics,
    renderX: number,
    renderY: number,
    renderRot: number
  ) => {
    const glyph = glyphRefs.current[idx];
    if (!glyph) return;

    if (lastPhaseRef.current[idx] !== p.phase) {
      lastPhaseRef.current[idx] = p.phase;
      glyph.setAttribute('data-phase', p.phase);
      glyph.setAttribute('data-floating', p.phase === 'floating' ? 'true' : 'false');
    }

    if (p.phase === 'home') {
      glyph.style.transform = 'translate3d(0px, 0px, 0) rotate(0deg)';
      glyph.style.opacity = '1';
    } else {
      glyph.style.transform = `translate3d(${renderX.toFixed(2)}px, ${renderY.toFixed(2)}px, 0) rotate(${renderRot.toFixed(2)}deg)`;
      glyph.style.opacity = p.opacity.toFixed(3);
    }

    const trails = trailRefs.current[idx];
    if (!trails) return;
    const showTrails =
      p.phase === 'floating' || (p.phase === 'returning' && Math.hypot(renderX, renderY) > 8);
    for (let t = 0; t < TRAIL_FRACTIONS.length; t++) {
      const star = trails[t];
      if (!star) continue;
      if (!showTrails) {
        star.style.opacity = '0';
      } else {
        const f = TRAIL_FRACTIONS[t];
        const tx = renderX * f;
        const ty = renderY * f;
        const scale = 1 - t * 0.22;
        star.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale})`;
        star.style.opacity = (0.85 - t * 0.22).toFixed(2);
      }
    }
  };

  const ensureLoopRunning = () => {
    if (rafRef.current || reducedRef.current) return;

    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.045);
      lastTime = now;

      let anyActive = false;
      const list = physicsRef.current;

      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (p.phase === 'home') continue;
        anyActive = true;

        if (p.phase === 'intro') {
          if (now - p.introStart < p.introDelay) {
            applyLetterDom(i, p, p.x, p.y, p.rotate);
            continue;
          }
          p.opacity = Math.min(1, p.opacity + dt * 4.8);
          const ax = -INTRO_SPRING_STIFFNESS * p.x - INTRO_SPRING_DAMPING * p.vx;
          const ay = -INTRO_SPRING_STIFFNESS * p.y - INTRO_SPRING_DAMPING * p.vy;
          const ar = -INTRO_SPRING_STIFFNESS * p.rotate - INTRO_SPRING_DAMPING * p.vr;
          p.vx += ax * dt;
          p.vy += ay * dt;
          p.vr += ar * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rotate += p.vr * dt;

          if (
            now - p.introStart - p.introDelay > 1300 ||
            (Math.abs(p.x) < 0.6 &&
              Math.abs(p.y) < 0.6 &&
              Math.abs(p.rotate) < 0.6 &&
              Math.abs(p.vx) < 3 &&
              Math.abs(p.vy) < 3)
          ) {
            p.x = 0;
            p.y = 0;
            p.rotate = 0;
            p.vx = 0;
            p.vy = 0;
            p.vr = 0;
            p.opacity = 1;
            p.phase = 'home';
          }
          applyLetterDom(i, p, p.x, p.y, p.rotate);
          continue;
        }

        if (p.phase === 'floating') {
          const elapsed = now - p.floatStart;
          const tSec = elapsed / 1000;
          const decay = Math.exp(-SPACE_COAST_DRAG * dt);
          p.vx *= decay;
          p.vy *= decay;
          p.vr *= Math.exp(-0.75 * dt);

          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rotate += p.vr * dt;

          // Keep base center inside viewport bounds (gently reflect at edges)
          if (p.x < p.minX) {
            p.x = p.minX;
            p.vx = Math.abs(p.vx) * 0.4;
          } else if (p.x > p.maxX) {
            p.x = p.maxX;
            p.vx = -Math.abs(p.vx) * 0.4;
          }
          if (p.y < p.minY) {
            p.y = p.minY;
            p.vy = Math.abs(p.vy) * 0.4;
          } else if (p.y > p.maxY) {
            p.y = p.maxY;
            p.vy = -Math.abs(p.vy) * 0.4;
          }

          // Smooth continuous zero-gravity drift & gentle tumble so letter never sits still over 5s
          const driftRamp = Math.min(1, tSec / 0.6);
          const driftX = Math.sin(tSec * p.driftFreqX + p.bobSeed) * p.driftAmpX * driftRamp;
          const driftY = Math.cos(tSec * p.bobFreq + p.bobSeed * 1.3) * p.driftAmpY * driftRamp;
          const tumbleWave = Math.sin(tSec * 1.45 + p.bobSeed) * 8 * driftRamp;

          const renderX = clamp(p.x + driftX, p.minX, p.maxX);
          const renderY = clamp(p.y + driftY, p.minY, p.maxY);
          const renderRot = p.rotate + tumbleWave;

          if (elapsed >= FLOAT_DURATION_MS) {
            p.x = renderX;
            p.y = renderY;
            p.rotate = renderRot;
            p.phase = 'returning';
          }

          applyLetterDom(i, p, renderX, renderY, renderRot);
          continue;
        }

        if (p.phase === 'returning') {
          const ax = -RETURN_SPRING_STIFFNESS * p.x - RETURN_SPRING_DAMPING * p.vx;
          const ay = -RETURN_SPRING_STIFFNESS * p.y - RETURN_SPRING_DAMPING * p.vy;
          const ar = -RETURN_SPRING_STIFFNESS * p.rotate - RETURN_SPRING_DAMPING * p.vr;
          p.vx += ax * dt;
          p.vy += ay * dt;
          p.vr += ar * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rotate += p.vr * dt;

          if (
            Math.abs(p.x) < 0.35 &&
            Math.abs(p.y) < 0.35 &&
            Math.abs(p.rotate) < 0.35 &&
            Math.abs(p.vx) < 1.2 &&
            Math.abs(p.vy) < 1.2
          ) {
            p.x = 0;
            p.y = 0;
            p.rotate = 0;
            p.vx = 0;
            p.vy = 0;
            p.vr = 0;
            p.phase = 'home';
          }
          applyLetterDom(i, p, p.x, p.y, p.rotate);
        }
      }

      if (anyActive) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  // Initialize intro fly-in scatter positions + rolling pointer sample tracker
  useEffect(() => {
    const isReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reducedRef.current = isReduced;

    const now = performance.now();
    physicsRef.current = Array.from({ length: totalLetters }, (_, i) => {
      if (isReduced) {
        return {
          phase: 'home',
          x: 0,
          y: 0,
          rotate: 0,
          vx: 0,
          vy: 0,
          vr: 0,
          opacity: 1,
          floatStart: 0,
          introStart: now,
          introDelay: 0,
          bobSeed: i,
          bobFreq: 2.0,
          driftFreqX: 1.5,
          driftAmpX: 10,
          driftAmpY: 10,
          minX: -200,
          maxX: 200,
          minY: -150,
          maxY: 150,
        };
      }
      return {
        phase: 'intro',
        x: seededValue(i * 13 + 3, -180, 180),
        y: seededValue(i * 29 + 7, -130, 110),
        rotate: seededValue(i * 41 + 11, -34, 34),
        vx: 0,
        vy: 0,
        vr: 0,
        opacity: 0.15,
        floatStart: 0,
        introStart: now,
        introDelay: i * 26,
        bobSeed: seededValue(i * 17, 0, Math.PI * 2),
        bobFreq: seededValue(i * 23, 1.5, 2.3),
        driftFreqX: seededValue(i * 31, 1.1, 1.9),
        driftAmpX: seededValue(i * 37, 8, 15),
        driftAmpY: seededValue(i * 43, 8, 15),
        minX: -350,
        maxX: 350,
        minY: -250,
        maxY: 350,
      };
    });

    physicsRef.current.forEach((p, idx) => applyLetterDom(idx, p, p.x, p.y, p.rotate));
    if (!isReduced) {
      ensureLoopRunning();
    }

    const onWindowPointerMove = (e: PointerEvent) => {
      const t = e.timeStamp > 0 ? e.timeStamp : performance.now();
      const samples = samplesRef.current;
      const last = samples[samples.length - 1];
      if (!last || last.x !== e.clientX || last.y !== e.clientY) {
        samples.push({ x: e.clientX, y: e.clientY, t });
        if (samples.length > 6) samples.shift();
      }
    };

    window.addEventListener('pointermove', onWindowPointerMove, { capture: true, passive: true });
    return () => {
      window.removeEventListener('pointermove', onWindowPointerMove, { capture: true });
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalLetters]);

  const computeViewportBounds = (idx: number) => {
    const rect = wrapperRefs.current[idx]?.getBoundingClientRect();
    if (!rect || typeof window === 'undefined') {
      return { minX: -350, maxX: 350, minY: -200, maxY: 350 };
    }
    const pad = 14;
    return {
      minX: Math.min(0, -(rect.left - pad)),
      maxX: Math.max(0, window.innerWidth - pad - rect.right),
      minY: Math.min(0, -(rect.top - pad)),
      maxY: Math.max(0, window.innerHeight - pad - rect.bottom),
    };
  };

  const launchLetter = (idx: number, dirX: number, dirY: number, distancePx: number) => {
    const p = physicsRef.current[idx];
    if (!p || p.phase !== 'home' || reducedRef.current) return;

    const bounds = computeViewportBounds(idx);
    p.minX = bounds.minX;
    p.maxX = bounds.maxX;
    p.minY = bounds.minY;
    p.maxY = bounds.maxY;

    // Initial impulse scaled to integrate cleanly toward requested coast distance under SPACE_COAST_DRAG
    const clampedDist = clamp(distancePx, 30, 350);
    const initialSpeed = clampedDist * SPACE_COAST_DRAG;

    p.phase = 'floating';
    p.floatStart = performance.now();
    p.vx = dirX * initialSpeed;
    p.vy = dirY * initialSpeed;
    p.vr = (idx % 2 === 0 ? 1 : -1) * seededValue(idx + Math.round(clampedDist), 16, 42);

    applyLetterDom(idx, p, 0, 0, 0);
    ensureLoopRunning();
  };

  const handleLetterHover = (idx: number, e: ReactPointerEvent<HTMLSpanElement>) => {
    if (reducedRef.current) return;
    if (e.pointerType === 'touch') return;

    const p = physicsRef.current[idx];
    if (!p || p.phase !== 'home') return;

    const t = e.timeStamp > 0 ? e.timeStamp : performance.now();
    const samples = samplesRef.current;
    const last = samples[samples.length - 1];
    if (!last || last.x !== e.clientX || last.y !== e.clientY) {
      samples.push({ x: e.clientX, y: e.clientY, t });
      if (samples.length > 6) samples.shift();
    }

    const curr = samples[samples.length - 1];
    // Pick the earliest sample within the last 45ms (or immediate previous sample) for responsive px/ms speed
    let base: PointerSample | undefined;
    for (let s = 0; s < samples.length - 1; s++) {
      if (curr.t - samples[s].t <= 45) {
        base = samples[s];
        break;
      }
    }
    if (!base && samples.length >= 2) {
      base = samples[samples.length - 2];
    }

    let dx = base ? curr.x - base.x : 0;
    let dy = base ? curr.y - base.y : 0;
    let dt = base ? Math.max(4, curr.t - base.t) : 16;
    let moveDist = Math.hypot(dx, dy);

    let dirX = 0;
    let dirY = -1;

    if (moveDist >= 0.5) {
      // Float in the SAME direction as cursor movement
      dirX = dx / moveDist;
      dirY = dy / moveDist;
    } else {
      const rect = wrapperRefs.current[idx]?.getBoundingClientRect();
      if (rect) {
        const rx = e.clientX - (rect.left + rect.width / 2);
        const ry = e.clientY - (rect.top + rect.height / 2);
        const rLen = Math.hypot(rx, ry) || 1;
        dirX = rx / rLen;
        dirY = ry / rLen;
      }
      moveDist = 1.6;
      dt = 16;
    }

    // Slow (0.1 px/ms) -> ~30px, Fast (2.5+ px/ms) -> ~350px, smooth scaling between
    const speedPxPerMs = moveDist / dt;
    const tNorm = clamp((speedPxPerMs - 0.1) / (2.5 - 0.1), 0, 1);
    const distance = 30 + tNorm * 320;

    launchLetter(idx, dirX, dirY, distance);
  };

  const handleLetterTap = (idx: number, e: ReactPointerEvent<HTMLSpanElement>) => {
    if (reducedRef.current) return;
    if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;

    const p = physicsRef.current[idx];
    if (!p || p.phase !== 'home') return;

    const angle = Math.random() * Math.PI * 2;
    const distance = 90 + Math.random() * 140;
    launchLetter(idx, Math.cos(angle), Math.sin(angle), distance);
  };

  return (
    <span
      className={`relative inline-flex flex-wrap items-baseline justify-center gap-x-[0.22em] select-none ${className}`}
    >
      {/* Accessible full name read once by screen readers */}
      <span className="sr-only">{text}</span>

      <span
        aria-hidden="true"
        className="inline-flex flex-wrap items-baseline justify-center gap-x-[0.22em]"
      >
        {words.map((wordGroup, wIdx) => (
          <span key={wIdx} className="inline-flex whitespace-nowrap">
            {wordGroup.items.map(({ ch, idx }) => (
              <span
                key={idx}
                ref={(el) => {
                  wrapperRefs.current[idx] = el;
                }}
                onPointerEnter={(e) => handleLetterHover(idx, e)}
                onPointerMove={(e) => handleLetterHover(idx, e)}
                onPointerDown={(e) => handleLetterTap(idx, e)}
                className="relative inline-block cursor-pointer"
              >
                {/* Tiny trailing space dust stars while letter floats */}
                {TRAIL_FRACTIONS.map((_, tIdx) => (
                  <span
                    key={tIdx}
                    ref={(el) => {
                      if (!trailRefs.current[idx]) trailRefs.current[idx] = [];
                      trailRefs.current[idx][tIdx] = el;
                    }}
                    aria-hidden="true"
                    style={{
                      backgroundColor: TRAIL_COLORS[tIdx],
                      boxShadow: `0 0 8px 1px ${TRAIL_COLORS[tIdx]}`,
                      opacity: 0,
                    }}
                    className="pointer-events-none absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  />
                ))}

                {/* Moving inner glyph (pointer-events: none) with optical padding so cursive overhangs are never clipped by background-clip */}
                <span
                  ref={(el) => {
                    glyphRefs.current[idx] = el;
                  }}
                  style={{ '--glyph-delay': `${-(idx * 0.35).toFixed(2)}s` } as CSSProperties}
                  className="hero-glyph-fill pointer-events-none -mx-[0.22em] -my-[0.18em] inline-block px-[0.22em] py-[0.18em] will-change-transform"
                >
                  {ch}
                </span>
              </span>
            ))}
          </span>
        ))}
      </span>
    </span>
  );
}
