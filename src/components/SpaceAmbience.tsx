'use client';

import { useEffect, useRef } from 'react';

interface StarParticle {
  x: number;
  y: number;
  r: number;
  depth: number;
  phase: number;
  speed: number;
  colorIdx: number;
  sparkle: boolean;
}

interface ShootingMeteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

const LIGHT_COLORS = ['#6366f1', '#ec4899', '#0ea5e9', '#f59e0b', '#10b981'];
const DARK_COLORS = ['#ffffff', '#a5b4fc', '#f9a8d4', '#7dd3fc', '#fde68a'];
const LINK_MAX_DIST_SQ = 16900; // 130px^2

/**
 * Lightweight interactive cosmic background across the full site:
 * drifting nebula clouds, scroll & pointer parallax starfield, cursor constellation threads,
 * and occasional shooting meteors—capped at DPR 1 & adaptive FPS for zero input/scroll lag.
 */
export function SpaceAmbience() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isDark = document.documentElement.classList.contains('dark');

    const pointer = { x: -9999, y: -9999, active: false, lastMoveAt: 0 };
    let scrollY = window.scrollY;
    let nextMeteorAt = performance.now() + 2800;
    const meteors: ShootingMeteor[] = [];

    const makeStars = (count: number): StarParticle[] =>
      Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.0 + Math.random() * 1.4,
        depth: 0.35 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        speed: 0.7 + Math.random() * 1.2,
        colorIdx: i % 5,
        sparkle: i % 8 === 0,
      }));

    let stars = makeStars(width < 640 ? 32 : 52);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      // DPR 1 cuts canvas raster fill-rate by 75% on Retina/HiDPI displays while keeping stars crisp
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      stars = makeStars(width < 640 ? 32 : 52);
    };
    resize();

    const spawnMeteor = () => {
      const colors = isDark ? DARK_COLORS : LIGHT_COLORS;
      const startX = width * (0.35 + Math.random() * 0.6);
      const startY = height * (0.04 + Math.random() * 0.35);
      meteors.push({
        x: startX,
        y: startY,
        vx: -(7.5 + Math.random() * 3.5),
        vy: 3.1 + Math.random() * 2.0,
        life: 0,
        maxLife: 34 + Math.random() * 14,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    };

    let rafId = 0;
    let lastDrawTime = 0;
    let disposed = false;

    const drawFrame = (now: number) => {
      if (disposed) return;

      if (!reduced) {
        if (document.hidden) {
          rafId = 0;
          return;
        }
        // ~32fps ambient cadence; temporarily boosts when meteor or recent scroll/pointer motion is active
        const busy = meteors.length > 0 || now - pointer.lastMoveAt < 350;
        const minInterval = busy ? 22 : 34;
        if (now - lastDrawTime < minInterval) {
          rafId = window.requestAnimationFrame(drawFrame);
          return;
        }
      }

      lastDrawTime = now;
      ctx.clearRect(0, 0, width, height);

      const colors = isDark ? DARK_COLORS : LIGHT_COLORS;
      const baseAlpha = isDark ? 0.68 : 0.42;
      const pxOffset = pointer.active ? (pointer.x / width - 0.5) * 16 : 0;
      const pyOffset = pointer.active ? (pointer.y / height - 0.5) * 12 : 0;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = ((s.x - pxOffset * s.depth) % width + width) % width;
        const sy = ((s.y - scrollY * 0.08 * s.depth - pyOffset * s.depth) % height + height) % height;

        const twinkle = reduced
          ? 0.75
          : 0.45 + 0.55 * Math.sin(now * 0.0018 * s.speed + s.phase);
        let alpha = baseAlpha * twinkle;
        const col = colors[s.colorIdx];

        if (pointer.active && !reduced) {
          const dx = pointer.x - sx;
          const dy = pointer.y - sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < LINK_MAX_DIST_SQ) {
            const proximity = 1 - distSq / LINK_MAX_DIST_SQ;
            alpha = Math.min(1, alpha + proximity * 0.45);
            ctx.strokeStyle = col;
            ctx.globalAlpha = proximity * (isDark ? 0.24 : 0.16);
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.sparkle && twinkle > 0.78) {
          const arm = s.r * 2.6;
          ctx.strokeStyle = col;
          ctx.lineWidth = 1;
          ctx.globalAlpha = alpha * 0.72;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }
      }

      if (!reduced && now >= nextMeteorAt) {
        spawnMeteor();
        nextMeteorAt = now + 4200 + Math.random() * 3200;
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;

        const t = m.life / m.maxLife;
        if (t >= 1) {
          meteors.splice(i, 1);
          continue;
        }

        const fade = Math.sin(t * Math.PI);
        const tailX = m.x - m.vx * 6.5;
        const tailY = m.y - m.vy * 6.5;

        ctx.globalAlpha = fade * (isDark ? 0.82 : 0.52);
        ctx.strokeStyle = m.color;
        ctx.lineWidth = 1.7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = isDark ? '#ffffff' : m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (!reduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const observer = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
      if (reduced) drawFrame(performance.now());
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      pointer.lastMoveAt = performance.now();
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
      pointer.lastMoveAt = performance.now();
    };
    const onVisibility = () => {
      if (!document.hidden && !reduced && !rafId) {
        lastDrawTime = 0;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    drawFrame(performance.now());

    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{ contain: 'strict' }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Soft dawn nebula in light mode, deep space nebula in dark mode (pure GPU transform drift) */}
      <div
        className="bg-nebula-a absolute -top-32 -left-24 h-[520px] w-[580px] rounded-full opacity-65 will-change-transform dark:opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 132, 86, 0.28) 0%, rgba(236, 72, 153, 0.16) 46%, transparent 72%)',
        }}
      />
      <div
        className="bg-nebula-b absolute top-1/4 -right-28 h-[540px] w-[600px] rounded-full opacity-60 will-change-transform dark:opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(91, 75, 255, 0.15) 48%, transparent 72%)',
        }}
      />
      <div
        className="bg-nebula-a absolute -bottom-36 left-1/4 h-[460px] w-[560px] rounded-full opacity-55 will-change-transform dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(251, 191, 36, 0.22) 0%, rgba(16, 185, 129, 0.14) 48%, transparent 72%)',
        }}
      />

      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
