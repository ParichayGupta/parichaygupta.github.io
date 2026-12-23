'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';
import type { SkyWeatherState } from '@/lib/weather';

const GRID_CELL = 24;
const PIXEL_BLOCK = 6;

function getSkyStops(weather: SkyWeatherState, isDark: boolean): [string, string, string] {
  if (isDark) {
    if (weather.condition === 'rain' || weather.condition === 'storm') {
      return ['rgba(24, 32, 52, 0.92)', 'rgba(42, 55, 82, 0.56)', 'rgba(19, 20, 23, 0)'];
    }
    if (weather.period === 'morning') {
      return ['rgba(58, 40, 56, 0.92)', 'rgba(84, 54, 68, 0.52)', 'rgba(19, 20, 23, 0)'];
    }
    return ['rgba(28, 34, 66, 0.94)', 'rgba(54, 60, 104, 0.55)', 'rgba(19, 20, 23, 0)'];
  }

  // Light mode stops stay smooth & high-value so #16171A header text stays razor sharp
  if (weather.condition === 'rain' || weather.condition === 'storm') {
    return ['rgba(154, 168, 192, 0.72)', 'rgba(198, 208, 224, 0.40)', 'rgba(244, 244, 241, 0)'];
  }
  if (weather.condition === 'cloudy') {
    return ['rgba(168, 182, 206, 0.68)', 'rgba(208, 217, 232, 0.38)', 'rgba(244, 244, 241, 0)'];
  }
  switch (weather.period) {
    case 'morning':
      return ['rgba(242, 178, 142, 0.66)', 'rgba(248, 214, 190, 0.36)', 'rgba(244, 244, 241, 0)'];
    case 'afternoon':
      return ['rgba(148, 192, 236, 0.62)', 'rgba(196, 222, 246, 0.34)', 'rgba(244, 244, 241, 0)'];
    case 'evening':
    case 'night':
    default:
      // Smooth periwinkle-lavender twilight gradient matching the attached screenshot
      return ['rgba(138, 147, 210, 0.72)', 'rgba(186, 192, 234, 0.40)', 'rgba(244, 244, 241, 0)'];
  }
}

function drawDynamicSky(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isDark: boolean,
  weather: SkyWeatherState,
  tick: number
) {
  ctx.clearRect(0, 0, width, height);

  // 1. Smooth gradient sky backdrop (no harsh checkerboard behind header nav links)
  const [cTop, cMid, cBottom] = getSkyStops(weather, isDark);
  const grad = ctx.createLinearGradient(0, 0, 0, 152);
  grad.addColorStop(0, cTop);
  grad.addColorStop(0.55, cMid);
  grad.addColorStop(1, cBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, 152);

  // 2. Crisp small pixel stars & sparkles in upper sky (avoid center text lane)
  const isTwilight = !weather.isDay || weather.period === 'evening' || weather.period === 'night';
  const starOpacity = weather.condition === 'cloudy' ? 0.25 : 0.88;
  if (isTwilight) {
    const stars = [
      [0.03, 18],
      [0.12, 22],
      [0.24, 12],
      [0.44, 8],
      [0.54, 16],
      [0.64, 58],
      [0.68, 22],
      [0.82, 34],
      [0.95, 24],
    ];
    for (let i = 0; i < stars.length; i++) {
      const [sx, sy] = stars[i];
      const twinkle = (tick + i) % 4 === 0 ? 0.45 : starOpacity;
      ctx.fillStyle = isDark
        ? `rgba(244, 244, 241, ${twinkle})`
        : `rgba(255, 255, 255, ${twinkle})`;
      ctx.fillRect(Math.floor(sx * width), sy, 5, 5);
    }
  }

  // 3. Celestial body on the left outer margin (away from centered header)
  const celestialX = width >= 1040 ? Math.max(48, Math.floor(width * 0.065)) : 20;
  const celestialY = width >= 1040 ? 34 : 78;
  const u = 6;

  if (isTwilight) {
    // Pixel crescent moon + diagonal fading shooting star trail
    const moonLit = isDark ? '#F5F3FF' : '#FFFFFF';
    const moonShade = isDark ? '#4F5A9E' : '#7E88C6';
    const moonPixels: Array<[number, number, string]> = [
      [2, 0, moonLit], [3, 0, moonLit], [4, 0, moonShade],
      [1, 1, moonLit], [2, 1, moonLit], [4, 1, moonShade], [5, 1, moonShade],
      [0, 2, moonLit], [1, 2, moonLit], [2, 2, moonLit], [5, 2, moonShade],
      [0, 3, moonLit], [1, 3, moonLit], [2, 3, moonLit], [5, 3, moonShade],
      [0, 4, moonLit], [1, 4, moonLit], [2, 4, moonLit], [5, 4, moonShade],
      [1, 5, moonLit], [2, 5, moonLit], [3, 5, moonLit], [4, 5, moonShade],
      [2, 6, moonLit], [3, 6, moonLit], [4, 6, moonShade],
    ];
    for (const [mx, my, col] of moonPixels) {
      ctx.fillStyle = col;
      ctx.fillRect(celestialX + mx * u, celestialY + my * u, u, u);
    }
    // Shooting-star trail stepping down-right
    const trail = [
      [6, 5, 0.72],
      [8, 6, 0.56],
      [10, 8, 0.42],
      [13, 10, 0.3],
      [17, 13, 0.2],
    ];
    for (const [tx, ty, a] of trail) {
      ctx.fillStyle = isDark ? `rgba(148, 166, 255, ${a})` : `rgba(88, 98, 172, ${a})`;
      ctx.fillRect(celestialX + tx * u, celestialY + ty * u, u + 1, u + 1);
    }
  } else {
    // Pixel sun for morning / afternoon
    const sunCore = '#FEF08A';
    const sunRim = '#F59E0B';
    for (let ry = 1; ry <= 4; ry++) {
      for (let rx = 1; rx <= 4; rx++) {
        ctx.fillStyle = rx === 1 || rx === 4 || ry === 1 || ry === 4 ? sunRim : sunCore;
        ctx.fillRect(celestialX + rx * u, celestialY + ry * u, u, u);
      }
    }
    ctx.fillStyle = sunRim;
    ctx.fillRect(celestialX + 2.5 * u, celestialY - u, u, u);
    ctx.fillRect(celestialX + 2.5 * u, celestialY + 6 * u, u, u);
    ctx.fillRect(celestialX - u, celestialY + 2.5 * u, u, u);
    ctx.fillRect(celestialX + 6 * u, celestialY + 2.5 * u, u, u);
  }

  // 4. Stepped Cloud Shelf BELOW header nav (y = 84..192px) so header text stays crisp
  const cols = Math.ceil(width / PIXEL_BLOCK);
  const bayer = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
  ];
  const cloudDensityBoost =
    weather.condition === 'cloudy' || weather.condition === 'rain' || weather.condition === 'storm'
      ? 0.2
      : 0;

  for (let r = 13; r < Math.floor(height / PIXEL_BLOCK); r++) {
    const t = (r - 13) / 18; // 0 at ~78px -> 1 near bottom 186px
    for (let c = 0; c < cols; c++) {
      const sc = c + Math.floor(tick * 0.4);
      const ridge =
        Math.sin(sc * 0.14) * 0.22 +
        Math.cos(sc * 0.31 + 1.1) * 0.14 +
        ((sc * 19 + r * 23) % 5) * 0.03;
      const bell = Math.sin(Math.min(1, t) * Math.PI);
      const density = bell * (0.58 + cloudDensityBoost) + ridge;
      const threshold = bayer[r & 3][c & 3] / 16;

      if (density < threshold + 0.34) continue;

      const fade = Math.max(0.18, 1 - Math.abs(t - 0.38) * 1.15);
      ctx.fillStyle = isDark
        ? `rgba(216, 224, 248, ${(fade * 0.16).toFixed(2)})`
        : `rgba(255, 255, 255, ${(fade * 0.92).toFixed(2)})`;
      ctx.fillRect(c * PIXEL_BLOCK, r * PIXEL_BLOCK, PIXEL_BLOCK, PIXEL_BLOCK);
    }
  }

  // 5. Pixel rain streaks when weather condition is rain or storm
  if (weather.condition === 'rain' || weather.condition === 'storm') {
    ctx.fillStyle = isDark ? 'rgba(130, 162, 255, 0.45)' : 'rgba(43, 75, 214, 0.28)';
    for (let i = 0; i < 28; i++) {
      const rx = ((i * 53 + tick * 19) % Math.max(200, width)) | 0;
      const ry = ((i * 29 + tick * 23) % 150) | 0;
      ctx.fillRect(rx, ry, 2, 7);
    }
  }
}

/**
 * Dynamic weather & time-of-day pixel sky banner that keeps the header row smooth & high-contrast.
 */
export function MinimalSkyBanner({
  open,
  weather,
}: {
  open: boolean;
  weather: SkyWeatherState;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tick = 0;

    const paint = () => {
      const w = canvas.parentElement?.clientWidth || window.innerWidth;
      const h = 196;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      drawDynamicSky(ctx, w, h, theme === 'dark', weather, tick);
    };

    paint();
    window.addEventListener('resize', paint);

    const intervalMs =
      weather.condition === 'rain' || weather.condition === 'storm' ? 240 : 850;
    const timer = reduced
      ? null
      : window.setInterval(() => {
          tick = (tick + 1) % 2000;
          paint();
        }, intervalMs);

    return () => {
      window.removeEventListener('resize', paint);
      if (timer !== null) window.clearInterval(timer);
    };
  }, [open, theme, weather]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-0 z-[1] overflow-hidden transition-all duration-300 ${
        open ? 'h-[196px] opacity-100' : 'h-0 opacity-0'
      }`}
    >
      <canvas ref={canvasRef} className="block h-[196px] w-full [image-rendering:pixelated]" />
    </div>
  );
}

/**
 * Grid-locked 24x24px square pixel trail on pointer move (Kathyaini blueprint style).
 */
export function MinimalCursorPixels() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isDark = theme === 'dark';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const active = new Map<string, { col: number; row: number; born: number; tone: number }>();
    let lastCell: { col: number; row: number } | null = null;
    let rafId = 0;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const stamp = (col: number, row: number, now: number) => {
      const key = `${col},${row}`;
      const existing = active.get(key);
      const tone = existing ? existing.tone : (col * 7 + row * 13) % 5 === 0 ? 1 : 0;
      active.set(key, { col, row, born: now, tone });
    };

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const lifeMs = 640;

      for (const [key, cell] of active.entries()) {
        const age = now - cell.born;
        if (age >= lifeMs) {
          active.delete(key);
          continue;
        }
        // Quantized discrete fade steps for authentic pixel craft feel
        const step = Math.floor((age / lifeMs) * 4);
        const alphas = isDark ? [0.24, 0.17, 0.11, 0.05] : [0.22, 0.16, 0.1, 0.04];
        const alpha = alphas[step] ?? 0;
        if (alpha <= 0) continue;

        ctx.fillStyle =
          cell.tone === 1
            ? isDark
              ? `rgba(120, 148, 255, ${alpha})`
              : `rgba(43, 75, 214, ${alpha})`
            : isDark
              ? `rgba(232, 130, 92, ${alpha})`
              : `rgba(222, 104, 64, ${alpha})`;

        ctx.fillRect(
          cell.col * GRID_CELL + 1,
          cell.row * GRID_CELL + 1,
          GRID_CELL - 1,
          GRID_CELL - 1
        );
      }

      if (active.size > 0) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const col = Math.floor(e.clientX / GRID_CELL);
      const row = Math.floor(e.clientY / GRID_CELL);
      const now = performance.now();

      if (lastCell && (lastCell.col !== col || lastCell.row !== row)) {
        const steps = Math.min(8, Math.max(Math.abs(col - lastCell.col), Math.abs(row - lastCell.row)));
        for (let i = 1; i <= steps; i++) {
          const ic = Math.round(lastCell.col + ((col - lastCell.col) * i) / steps);
          const ir = Math.round(lastCell.row + ((row - lastCell.row) * i) / steps);
          stamp(ic, ir, now);
        }
      } else {
        stamp(col, row, now);
      }
      lastCell = { col, row };

      if (!rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2]"
    />
  );
}

/**
 * Stepped pixel meadow/ground border anchored along the bottom of the minimal layout.
 */
export function MinimalGroundStrip() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const paint = () => {
      const w = canvas.parentElement?.clientWidth || window.innerWidth;
      const h = 36;
      canvas.width = w;
      canvas.height = h;

      const isDark = theme === 'dark';
      const tones = isDark
        ? ['#2d4124', '#24351d', '#3a512e', '#1a2515']
        : ['#b8cf8f', '#95b66a', '#6d9148', '#4f6d31'];
      const soil = isDark ? '#2a1f1b' : '#715141';

      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / PIXEL_BLOCK);

      for (let c = 0; c < cols; c++) {
        const crest = 1 + ((c * 7 + (c % 5) * 3) % 3);
        for (let r = 4 - crest; r < 4; r++) {
          ctx.fillStyle = tones[(c * 3 + r) % tones.length];
          ctx.fillRect(c * PIXEL_BLOCK, r * PIXEL_BLOCK, PIXEL_BLOCK, PIXEL_BLOCK);
        }
        // Soil anchor row
        ctx.fillStyle = soil;
        ctx.fillRect(c * PIXEL_BLOCK, 30, PIXEL_BLOCK, 6);
      }
    };

    paint();
    window.addEventListener('resize', paint);
    return () => window.removeEventListener('resize', paint);
  }, [theme]);

  return (
    <div aria-hidden="true" className="pointer-events-none mt-10 w-full overflow-hidden">
      <canvas ref={canvasRef} className="block h-9 w-full [image-rendering:pixelated]" />
    </div>
  );
}
