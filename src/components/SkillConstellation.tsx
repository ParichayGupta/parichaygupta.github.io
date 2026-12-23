'use client';

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE, type SkillElement } from '@/data/profile';
import { useTheme } from '@/context/ThemeContext';
import {
  getCachedGlowSprite,
  resolveStarType,
  type StarTypeDefinition,
} from '@/components/starTypes';

interface ResolvedConstellationNode {
  id: string;
  label: string;
  x: number;
  y: number;
  starDef: StarTypeDefinition;
  links: string[];
}

const NODE_ACCENTS = [
  '#f59e0b',
  '#ff6b4a',
  '#38bdf8',
  '#10b981',
  '#ec4899',
  '#6366f1',
  '#14b8a6',
  '#06b6d4',
  '#f43f5e',
  '#8b5cf6',
  '#fb923c',
  '#eab308',
] as const;

const BACKGROUND_DUST = Array.from({ length: 44 }, (_, i) => ({
  id: i,
  left: ((i * 37 + 11) % 94) + 3,
  top: ((i * 53 + 7) % 90) + 5,
  size: i % 4 === 0 ? 3 : 2,
  color: NODE_ACCENTS[i % NODE_ACCENTS.length],
}));

const BASE_IDLE_VELOCITY = 0.065; // calm clockwise orbital drift (rad/sec)
const ORBIT_SCALE = 0.8; // keeps 360deg rotated nodes cleanly inside stage bounds

function rotatePos(x: number, y: number, theta: number) {
  const dx = (x - 50) * ORBIT_SCALE;
  const dy = (y - 50) * ORBIT_SCALE;
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  return {
    rx: 50 + dx * cos - dy * sin,
    ry: 50 + dx * sin + dy * cos,
  };
}

/**
 * Deterministic golden-angle orbital placement for skills added without explicit x/y.
 */
function autoPlaceSkill(
  slotIdx: number,
  occupied: Array<{ x: number; y: number }>
): { x: number; y: number } {
  const goldenAngle = 2.399963229728653;
  for (let step = 0; step < 36; step++) {
    const idx = slotIdx + step;
    const angle = idx * goldenAngle + 0.4;
    const radius = 18 + ((idx * 13) % 24);
    const candidate = {
      x: Math.round(50 + Math.cos(angle) * radius),
      y: Math.round(50 + Math.sin(angle) * radius),
    };
    const tooClose = occupied.some(
      (p) => Math.hypot(p.x - candidate.x, p.y - candidate.y) < 14
    );
    if (!tooClose) return candidate;
  }
  const fallbackAngle = slotIdx * goldenAngle;
  return {
    x: Math.round(50 + Math.cos(fallbackAngle) * 32),
    y: Math.round(50 + Math.sin(fallbackAngle) * 30),
  };
}

/**
 * Enlarged frameless Liquid-Circles Star Constellation powered by PROFILE.skills and starTypes.tsx.
 * Preserves rotation, cursor parallax, drag-to-spin momentum, hover slowdown, connection lines,
 * exact positions, timing, and labels while rendering rich cached-corona celestial stars.
 */
export function SkillConstellation() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lineRefs = useRef<Record<string, SVGLineElement | null>>({});
  const thetaRef = useRef(0);
  const velocityRef = useRef(BASE_IDLE_VELOCITY);
  const hoveredRef = useRef(false);
  const dragStateRef = useRef<{
    active: boolean;
    lastAngle: number;
    lastX: number;
    moved: boolean;
  }>({ active: false, lastAngle: 0, lastX: 0, moved: false });

  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const [spritesReady, setSpritesReady] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Build resolved constellation nodes strictly from unified PROFILE.skills (no hard-coded skills)
  const { nodes, missingLinkWarnings } = useMemo(() => {
    const activeSkills: SkillElement[] = PROFILE.skills.filter(
      (s) => s.constellation !== false
    );
    const knownIds = new Set(activeSkills.map((s) => s.id));
    const occupied: Array<{ x: number; y: number }> = [];
    for (const s of activeSkills) {
      if (typeof s.x === 'number' && typeof s.y === 'number') {
        occupied.push({ x: s.x, y: s.y });
      }
    }

    const warnings: string[] = [];
    let autoSlot = 0;

    const resolved: ResolvedConstellationNode[] = activeSkills.map((skill) => {
      const hasCoords = typeof skill.x === 'number' && typeof skill.y === 'number';
      const coords = hasCoords
        ? { x: skill.x as number, y: skill.y as number }
        : autoPlaceSkill(autoSlot++, occupied);
      if (!hasCoords) occupied.push(coords);

      const validLinks: string[] = [];
      for (const targetId of skill.links || []) {
        if (!knownIds.has(targetId)) {
          warnings.push(
            `[SkillConstellation] Skill "${skill.id}" links to missing id "${targetId}" — ignoring.`
          );
          continue;
        }
        if (targetId !== skill.id && !validLinks.includes(targetId)) {
          validLinks.push(targetId);
        }
      }

      return {
        id: skill.id,
        label: skill.constellationLabel || skill.name,
        x: coords.x,
        y: coords.y,
        starDef: resolveStarType(skill.star),
        links: validLinks,
      };
    });

    return { nodes: resolved, missingLinkWarnings: warnings };
  }, []);

  useEffect(() => {
    for (const msg of missingLinkWarnings) {
      console.warn(msg);
    }
  }, [missingLinkWarnings]);

  useEffect(() => {
    setSpritesReady(true);
  }, []);

  const [activeId, setActiveId] = useState<string>(
    () => nodes.find((n) => n.id === 'spring')?.id ?? nodes[0]?.id ?? ''
  );

  const activeNode = nodes.find((n) => n.id === activeId) || nodes[0];

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const pairs: Array<{ key: string; a: ResolvedConstellationNode; b: ResolvedConstellationNode }> = [];
    const byId = new Map(nodes.map((n) => [n.id, n]));

    for (const node of nodes) {
      for (const targetId of node.links) {
        const target = byId.get(targetId);
        if (!target) continue;
        const pairKey = node.id < target.id ? `${node.id}-${target.id}` : `${target.id}-${node.id}`;
        if (seen.has(pairKey)) continue;
        seen.add(pairKey);
        pairs.push({ key: pairKey, a: node, b: target });
      }
    }
    return pairs;
  }, [nodes]);

  // 60fps direct-DOM rAF loop: drag momentum + hover focus slowdown + connected beams lock
  useEffect(() => {
    if (reduced || nodes.length === 0) return;
    let rafId = 0;
    let lastTime = performance.now();

    const applyPositions = (theta: number) => {
      const rotated = new Map<string, { rx: number; ry: number }>();
      for (const node of nodes) {
        const pos = rotatePos(node.x, node.y, theta);
        rotated.set(node.id, pos);
        const btn = nodeRefs.current[node.id];
        if (btn) {
          btn.style.left = `${pos.rx.toFixed(3)}%`;
          btn.style.top = `${pos.ry.toFixed(3)}%`;
        }
      }

      for (const edge of edges) {
        const line = lineRefs.current[edge.key];
        const pa = rotated.get(edge.a.id);
        const pb = rotated.get(edge.b.id);
        if (line && pa && pb) {
          line.setAttribute('x1', `${pa.rx.toFixed(3)}%`);
          line.setAttribute('y1', `${pa.ry.toFixed(3)}%`);
          line.setAttribute('x2', `${pb.rx.toFixed(3)}%`);
          line.setAttribute('y2', `${pb.ry.toFixed(3)}%`);
        }
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!dragStateRef.current.active) {
        const targetVel = hoveredRef.current ? 0 : BASE_IDLE_VELOCITY;
        const damping = hoveredRef.current ? 0.14 : 0.04;
        velocityRef.current += (targetVel - velocityRef.current) * damping;
        thetaRef.current += velocityRef.current * dt;
      }

      applyPositions(thetaRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [nodes, edges, reduced]);

  const computeAngle = (clientX: number, clientY: number) => {
    if (!stageRef.current) return 0;
    const rect = stageRef.current.getBoundingClientRect();
    return Math.atan2(clientY - (rect.top + rect.height / 2), clientX - (rect.left + rect.width / 2));
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    dragStateRef.current = {
      active: true,
      lastAngle: computeAngle(e.clientX, e.clientY),
      lastX: e.clientX,
      moved: false,
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced) return;

    if (dragStateRef.current.active) {
      const dxPx = e.clientX - dragStateRef.current.lastX;
      if (Math.abs(dxPx) > 3) {
        dragStateRef.current.moved = true;
        setIsDragging(true);
      }
      const nextAngle = computeAngle(e.clientX, e.clientY);
      let delta = nextAngle - dragStateRef.current.lastAngle;
      if (delta > Math.PI) delta -= Math.PI * 2;
      if (delta < -Math.PI) delta += Math.PI * 2;
      thetaRef.current += delta;
      velocityRef.current = Math.max(-4.5, Math.min(4.5, delta * 28));
      dragStateRef.current.lastAngle = nextAngle;
      dragStateRef.current.lastX = e.clientX;
      return;
    }

    if (stageRef.current && window.matchMedia('(pointer: fine)').matches) {
      const rect = stageRef.current.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
      stageRef.current.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
    }
  };

  const endDrag = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const handlePointerLeave = () => {
    endDrag();
    hoveredRef.current = false;
    if (stageRef.current) {
      stageRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  if (!activeNode) return null;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive liquid-circles skill star constellation"
      className={`relative mx-auto mt-6 w-full max-w-5xl select-none overflow-hidden touch-pan-y ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Hidden SVG Liquid Chromatic Dispersion Filter for outer liquid ring */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id="liquidChromaAura" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.025"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Soft Seamless Multi-Nebula Bloom (pure gradient, zero blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_28%_45%,rgba(255,107,74,0.14),transparent_62%),radial-gradient(ellipse_at_72%_40%,rgba(56,189,248,0.16),transparent_60%),radial-gradient(ellipse_at_50%_62%,rgba(236,72,153,0.12),transparent_64%)]"
      />

      {/* Enlarged Open Liquid-Circles Constellation Stage */}
      <div className="relative h-[370px] w-full px-6 py-4 sm:h-[440px] sm:px-10 lg:h-[500px]">
        <div
          ref={stageRef}
          className="relative h-full w-full transition-transform duration-150 ease-out will-change-transform"
        >
          {/* Concentric Liquid-Glass Rings with Chromatic Edge Dispersion + Intro Bloom */}
          <motion.div
            aria-hidden="true"
            initial={reduced ? false : { scale: 0.72, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            style={{ '--orb-dur': '9s', '--orb-delay': '0s' } as CSSProperties}
            className={`liquid-glass-ring pointer-events-none absolute top-1/2 left-1/2 h-[42%] w-[48%] -translate-x-1/2 -translate-y-1/2 ${
              reduced ? 'rounded-full' : 'animate-liquid-orb'
            }`}
          />
          <motion.div
            aria-hidden="true"
            initial={reduced ? false : { scale: 0.76, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            style={{ '--orb-dur': '11.5s', '--orb-delay': '-2.5s' } as CSSProperties}
            className={`liquid-glass-ring pointer-events-none absolute top-1/2 left-1/2 h-[68%] w-[72%] -translate-x-1/2 -translate-y-1/2 ${
              reduced ? 'rounded-full' : 'animate-liquid-orb'
            }`}
          />
          <motion.div
            aria-hidden="true"
            initial={reduced ? false : { scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={
              {
                '--orb-dur': '13.5s',
                '--orb-delay': '-5s',
                filter: reduced ? undefined : 'url(#liquidChromaAura)',
              } as CSSProperties
            }
            className={`liquid-glass-ring pointer-events-none absolute top-1/2 left-1/2 h-[92%] w-[90%] -translate-x-1/2 -translate-y-1/2 opacity-70 ${
              reduced ? 'rounded-full' : 'animate-liquid-orb'
            }`}
          />

          {/* Tiny pinpoint background dust stars */}
          {BACKGROUND_DUST.map((dot) => (
            <span
              key={dot.id}
              aria-hidden="true"
              style={{
                left: `${dot.left}%`,
                top: `${dot.top}%`,
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                backgroundColor: dot.color,
              }}
              className="pointer-events-none absolute rounded-full opacity-45 dark:opacity-65"
            />
          ))}

          {/* Distortion-free Constellation Light Threads dynamically locked to rotating Stars */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="constellationBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff6b4a" />
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
            {edges.map(({ key, a, b }) => {
              const pa = rotatePos(a.x, a.y, 0);
              const pb = rotatePos(b.x, b.y, 0);
              const isDirectEdge =
                (activeNode.id === a.id && activeNode.links.includes(b.id)) ||
                (activeNode.id === b.id && activeNode.links.includes(a.id));
              const isSecondary =
                activeNode.links.includes(a.id) && activeNode.links.includes(b.id);

              return (
                <line
                  key={key}
                  ref={(el) => {
                    lineRefs.current[key] = el;
                  }}
                  x1={`${pa.rx.toFixed(3)}%`}
                  y1={`${pa.ry.toFixed(3)}%`}
                  x2={`${pb.rx.toFixed(3)}%`}
                  y2={`${pb.ry.toFixed(3)}%`}
                  vectorEffect="non-scaling-stroke"
                  stroke={isDirectEdge ? 'url(#constellationBeam)' : '#8b7cff'}
                  strokeWidth={isDirectEdge ? 1.9 : isSecondary ? 1.15 : 0.9}
                  strokeOpacity={isDirectEdge ? 0.92 : isSecondary ? 0.48 : 0.22}
                  strokeDasharray={isDirectEdge ? undefined : '3 5'}
                />
              );
            })}
          </svg>

          {/* Each Skill Rendered as its Real Recognizable Astronomical Star + Clear Label */}
          {nodes.map((node, index) => {
            const isSelected = node.id === activeNode.id;
            const isConnected =
              activeNode.links.includes(node.id) || node.links.includes(activeNode.id);
            const initialPos = rotatePos(node.x, node.y, 0);
            const spriteUrl = spritesReady
              ? getCachedGlowSprite(node.starDef.id, theme)
              : null;

            return (
              <button
                key={node.id}
                ref={(el) => {
                  nodeRefs.current[node.id] = el;
                }}
                type="button"
                onMouseEnter={() => {
                  hoveredRef.current = true;
                  setActiveId(node.id);
                }}
                onMouseLeave={() => {
                  hoveredRef.current = false;
                }}
                onFocus={() => {
                  hoveredRef.current = true;
                  setActiveId(node.id);
                }}
                onBlur={() => {
                  hoveredRef.current = false;
                }}
                onClick={() => {
                  if (dragStateRef.current.moved) return;
                  setActiveId(node.id);
                }}
                style={
                  {
                    left: `${initialPos.rx.toFixed(3)}%`,
                    top: `${initialPos.ry.toFixed(3)}%`,
                    '--orb-dur': `${6.2 + (index % 4) * 1.1}s`,
                    '--orb-delay': `${-(index * 0.6)}s`,
                  } as CSSProperties
                }
                aria-pressed={isSelected}
                aria-label={`${node.label} — ${node.starDef.label}`}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isSelected ? 'z-20 scale-112' : isConnected ? 'z-10 scale-105' : 'hover:scale-108'
                } transition-transform duration-200`}
              >
                {/* Star Body (24-48px recognizable astronomical object from starTypes) */}
                {node.starDef.render({
                  theme,
                  reduced: Boolean(reduced),
                  spriteUrl,
                  sizePx: node.starDef.sizePx,
                })}

                {/* Clear Label Pill Preserved Below Star */}
                <span
                  className={`px-2.5 py-0.5 font-mono text-[10px] font-semibold whitespace-nowrap transition-colors duration-200 sm:text-[11px] ${
                    reduced ? 'rounded-full' : 'animate-liquid-orb'
                  } ${
                    isSelected
                      ? 'border border-white/65 bg-gradient-to-r from-coral via-berry to-accent text-white shadow-sm'
                      : isConnected
                        ? 'border border-sunny/75 bg-white/95 text-ink dark:border-sunny/50 dark:bg-obsidian-elevated/95 dark:text-chalk'
                        : 'border border-black/15 bg-white/88 text-ink/90 group-hover:border-sky/70 dark:border-white/20 dark:bg-obsidian-elevated/88 dark:text-chalk/90'
                  }`}
                >
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle Floating Constellation Telemetry Line */}
      <div className="mt-1 flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] text-black/60 dark:text-white/65">
        <span className="inline-flex items-center gap-2 rounded-full border border-sunny/40 bg-white/80 px-3.5 py-1 dark:border-sunny/30 dark:bg-obsidian-elevated/80">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-sunny"
          />
          <span className="font-semibold text-ink dark:text-chalk">{activeNode.label}</span>
          <span>·</span>
          <span className="text-accent dark:text-sky">{activeNode.starDef.label}</span>
          <span>·</span>
          <span>
            {edges.filter((e) => e.a.id === activeNode.id || e.b.id === activeNode.id).length} star
            links
          </span>
        </span>
        <span className="hidden opacity-75 sm:inline">Drag to spin orbit · Hover any star to focus</span>
      </div>
    </motion.div>
  );
}
