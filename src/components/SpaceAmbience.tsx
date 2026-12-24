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

/**
 * Interactive 60fps cosmic background across the full site:
 * drifting nebula clouds, scroll & pointer parallax starfield, subtle cursor constellation links,
 * and occasional shooting meteors—strictly pointer-events-none and honors prefers-reduced-motion.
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
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isDark = document.documentElement.classList.contains('dark');

    const pointer = { x: -9999, y: -9999, active: false };
    let scrollY = window.scrollY;
    let nextMeteorAt = performance.now() + 2600;
    const meteors: ShootingMeteor[] = [];

    const makeStars = (count: number): StarParticle[] =>
      Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 1.6,
        depth: 0.35 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        speed: 0.7 + Math.random() * 1.3,
        colorIdx: i % 5,
        sparkle: i % 7 === 0,
      }));

    let stars = makeStars(width < 640 ? 44 : 74);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = makeStars(width < 640 ? 44 : 74);
    };
    resize();

    const drawSparkle = (x: number, y: number, r: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      const arm = r * 2.8;
      ctx.beginPath();
      ctx.moveTo(x - arm, y);
      ctx.lineTo(x + arm, y);
      ctx.moveTo(x, y - arm);
      ctx.lineTo(x, y + arm);
      ctx.stroke();
      ctx.restore();
    };

    const spawnMeteor = () => {
      const colors = isDark ? DARK_COLORS : LIGHT_COLORS;
      const startX = width * (0.35 + Math.random() * 0.6);
      const startY = height * (0.04 + Math.random() * 0.35);
      meteors.push({
        x: startX,
        y: startY,
        vx: -(7.5 + Math.random() * 4),
        vy: 3.2 + Math.random() * 2.2,
        life: 0,
        maxLife: 38 + Math.random() * 16,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    };

    let rafId = 0;

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const colors = isDark ? DARK_COLORS : LIGHT_COLORS;
      const baseAlpha = isDark ? 0.68 : 0.42;

      const pxOffset = pointer.active ? (pointer.x / width - 0.5) * 18 : 0;
      const pyOffset = pointer.active ? (pointer.y / height - 0.5) * 14 : 0;

      // Draw parallax twinkling stars & gentle cursor constellation threads
      for (const s of stars) {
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
          if (distSq < 19600) {
            // Within 140px of cursor: brighten & trace subtle constellation link
            const proximity = 1 - Math.sqrt(distSq) / 140;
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
          drawSparkle(sx, sy, s.r, col, alpha * 0.75);
        }
      }

      // Draw occasional shooting meteors
      if (!reduced && now >= nextMeteorAt) {
        spawnMeteor();
        nextMeteorAt = now + 3800 + Math.random() * 3400;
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
        const tailX = m.x - m.vx * 7;
        const tailY = m.y - m.vy * 7;
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, m.color);
        grad.addColorStop(1, 'transparent');

        ctx.globalAlpha = fade * (isDark ? 0.85 : 0.55);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = isDark ? '#ffffff' : m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2);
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
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);

    drawFrame(performance.now());

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slowly drifting ambient aurora / nebula clouds */}
      <div
        className="bg-nebula-a absolute -top-32 -left-24 h-[460px] w-[520px] rounded-full opacity-55 dark:opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 107, 74, 0.22) 0%, rgba(236, 72, 153, 0.14) 45%, transparent 72%)',
        }}
      />
      <div
        className="bg-nebula-b absolute top-1/4 -right-28 h-[520px] w-[560px] rounded-full opacity-55 dark:opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(91, 75, 255, 0.15) 48%, transparent 72%)',
        }}
      />
      <div
        className="bg-nebula-a absolute -bottom-36 left-1/4 h-[440px] w-[540px] rounded-full opacity-45 dark:opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, rgba(251, 191, 36, 0.14) 46%, transparent 72%)',
        }}
      />

      {/* Interactive 60fps starfield, cursor stardust links & shooting meteors */}
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
