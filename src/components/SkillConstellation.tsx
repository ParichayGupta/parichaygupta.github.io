'use client';

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { FiArrowUpRight, FiX } from 'react-icons/fi';
import { PROFILE, type SkillCategoryId, type SkillElement } from '@/data/profile';
import { useTheme } from '@/context/ThemeContext';
import {
  getCachedGlowSprite,
  resolveStarType,
  type StarTypeDefinition,
  type StarTypeId,
} from '@/components/starTypes';

type CoreCategoryId = Exclude<SkillCategoryId, 'all'>;

interface CategoryMeta {
  id: CoreCategoryId;
  shortName: string;
  starType: StarTypeId;
  darkAccentHex: string;
  lightAccentHex: string;
  anchor: { x: number; y: number };
  labelAnchor: { x: number; y: number };
  spread: number;
}

const CATEGORY_CONFIG: Record<CoreCategoryId, CategoryMeta> = {
  languages: {
    id: 'languages',
    shortName: 'Languages',
    starType: 'solar-core',
    darkAccentHex: '#fbbf24',
    lightAccentHex: '#c2410c',
    anchor: { x: 50, y: 50 },
    labelAnchor: { x: 50, y: 31 },
    spread: 16.5,
  },
  architecture: {
    id: 'architecture',
    shortName: 'Architecture',
    starType: 'quasar',
    darkAccentHex: '#8b7cff',
    lightAccentHex: '#4f46e5',
    anchor: { x: 19, y: 21 },
    labelAnchor: { x: 15, y: 5.5 },
    spread: 19,
  },
  cloud: {
    id: 'cloud',
    shortName: 'Cloud',
    starType: 'blue-giant',
    darkAccentHex: '#38bdf8',
    lightAccentHex: '#0284c7',
    anchor: { x: 81, y: 21 },
    labelAnchor: { x: 85, y: 5.5 },
    spread: 17,
  },
  databases: {
    id: 'databases',
    shortName: 'Data & Cache',
    starType: 'emerald-pulsar',
    darkAccentHex: '#34d399',
    lightAccentHex: '#047857',
    anchor: { x: 20, y: 79 },
    labelAnchor: { x: 15, y: 94.5 },
    spread: 17,
  },
  tooling: {
    id: 'tooling',
    shortName: 'DevOps & AI',
    starType: 'nova',
    darkAccentHex: '#ec4899',
    lightAccentHex: '#be185d',
    anchor: { x: 80, y: 79 },
    labelAnchor: { x: 85, y: 94.5 },
    spread: 19,
  },
};

const CATEGORY_ORDER: CoreCategoryId[] = [
  'languages',
  'architecture',
  'databases',
  'cloud',
  'tooling',
];

interface ResolvedConstellationNode {
  id: string;
  name: string;
  label: string;
  category: CoreCategoryId;
  categoryMeta: CategoryMeta;
  x: number;
  y: number;
  starDef: StarTypeDefinition;
  sizePx: number;
  brightness: number;
  spike: boolean;
  showStaticLabel: boolean;
  showMobileLabel: boolean;
  labelSide: 'top' | 'bottom';
  rolesCount: number;
  projectsCount: number;
  usageCount: number;
  experienceIds: string[];
  projectIds: string[];
  note: string;
  twinkleDur: string;
  twinkleDelay: string;
}

interface ConstellationEdge {
  key: string;
  a: ResolvedConstellationNode;
  b: ResolvedConstellationNode;
  sharedCount: number;
  isManual: boolean;
  sameCategory: boolean;
}

function seededUnit(index: number, salt: number): number {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface BgStar {
  id: number;
  left: number;
  top: number;
  size: number;
  darkColor: string;
  lightColor: string;
  opacity: number;
  dur: string;
  delay: string;
}

function buildBackgroundLayer(
  count: number,
  salt: number,
  minSize: number,
  maxSize: number,
  minOp: number,
  maxOp: number
): BgStar[] {
  const darkTints = ['#ffffff', '#bae6fd', '#fde68a', '#c4b5fd', '#a7f3d0'];
  const lightTints = ['#6366f1', '#ec4899', '#0ea5e9', '#f59e0b', '#10b981'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: 2 + seededUnit(i + 1, salt) * 96,
    top: 2 + seededUnit(i + 1, salt + 17) * 96,
    size: minSize + seededUnit(i + 1, salt + 31) * (maxSize - minSize),
    darkColor: darkTints[i % darkTints.length],
    lightColor: lightTints[i % lightTints.length],
    opacity: minOp + seededUnit(i + 1, salt + 53) * (maxOp - minOp),
    dur: `${(3.4 + seededUnit(i + 1, salt + 71) * 4.2).toFixed(2)}s`,
    delay: `${(-seededUnit(i + 1, salt + 89) * 6).toFixed(2)}s`,
  }));
}

const BG_LAYER_FAR = buildBackgroundLayer(58, 3, 1.0, 1.45, 0.24, 0.56);
const BG_LAYER_MID = buildBackgroundLayer(32, 19, 1.4, 2.0, 0.34, 0.72);
const BG_LAYER_NEAR = buildBackgroundLayer(18, 41, 1.9, 2.6, 0.42, 0.86);

const BASE_IDLE_VELOCITY = 0.042; // calm clockwise sidereal drift (rad/sec)
const ORBIT_SCALE = 0.88; // generous open stage width & height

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

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function countShared(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const setB = new Set(b);
  let count = 0;
  for (const item of a) {
    if (setB.has(item)) count++;
  }
  return count;
}

/**
 * Frameless Interactive Astrophotography Skill Constellation rendered directly on the site background.
 * Preserves drag-to-spin momentum, hover focus slowdown, orbital rotation, and editable profile data.
 */
export function SkillConstellation() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const bgFarRef = useRef<HTMLDivElement | null>(null);
  const bgMidRef = useRef<HTMLDivElement | null>(null);
  const bgNearRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const catLabelRefs = useRef<Record<string, HTMLSpanElement | null>>({});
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
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const focusedId = hoveredId ?? selectedId;
  const isLight = theme === 'light';

  useEffect(() => {
    setSpritesReady(true);
  }, []);

  // Resolve all categories, nodes, well-spaced positions, co-occurrence edges, and collision-free labels from PROFILE
  const {
    nodes,
    edges,
    categoryLabels,
    missingLinkWarnings,
    maxShared,
  } = useMemo(() => {
    const skillsList = PROFILE.skills;
    const knownIds = new Set(skillsList.map((s) => s.id));
    const warnings: string[] = [];

    const byCat = new Map<CoreCategoryId, SkillElement[]>();
    for (const catId of CATEGORY_ORDER) byCat.set(catId, []);
    for (const skill of skillsList) {
      const catId: CoreCategoryId =
        skill.category && skill.category in CATEGORY_CONFIG ? skill.category : 'tooling';
      byCat.get(catId)!.push(skill);
    }

    const usageCounts = skillsList.map(
      (s) => (s.experienceIds?.length ?? 0) + (s.projectIds?.length ?? 0)
    );
    const minUsage = Math.min(...usageCounts, 1);
    const maxUsage = Math.max(...usageCounts, 2);

    const posMap = new Map<string, { x: number; y: number; pinned: boolean }>();
    const goldenAngle = 2.399963229728653;

    for (const catId of CATEGORY_ORDER) {
      const meta = CATEGORY_CONFIG[catId];
      const members = [...(byCat.get(catId) ?? [])].sort((a, b) => {
        const ua = (a.experienceIds?.length ?? 0) + (a.projectIds?.length ?? 0);
        const ub = (b.experienceIds?.length ?? 0) + (b.projectIds?.length ?? 0);
        return ub - ua;
      });

      let slot = 0;
      for (const skill of members) {
        // Java and Spring Boot sit clearly spaced at the galactic center (top/bottom opposing labels)
        if (skill.id === 'java') {
          posMap.set(skill.id, { x: 42.5, y: 47.5, pinned: true });
          continue;
        }
        if (skill.id === 'spring') {
          posMap.set(skill.id, { x: 57.5, y: 53.5, pinned: true });
          continue;
        }

        const idx = slot++;
        if (catId === 'languages') {
          // Place secondary languages stars away from Java(top) & Spring(bottom) label zones
          const presets = [
            { x: 35.0, y: 58.5 },
            { x: 64.0, y: 41.0 },
            { x: 54.0, y: 37.5 },
            { x: 36.0, y: 65.5 },
            { x: 64.5, y: 63.0 },
          ];
          if (idx < presets.length) {
            posMap.set(skill.id, { ...presets[idx], pinned: true });
            continue;
          }
          const ang = idx * goldenAngle;
          const rad = 16 + Math.floor(idx / 5) * 3.5;
          posMap.set(skill.id, {
            x: clamp(meta.anchor.x + Math.cos(ang) * rad, 12, 88),
            y: clamp(meta.anchor.y + Math.sin(ang) * rad, 14, 86),
            pinned: false,
          });
          continue;
        }

        const angle = idx * goldenAngle + 0.45;
        const frac = members.length <= 2 ? 0.6 : (idx + 1) / Math.max(2, members.length);
        const ringR = 6.0 + Math.sqrt(frac) * (meta.spread - 4.5);

        posMap.set(skill.id, {
          x: clamp(meta.anchor.x + Math.cos(angle) * ringR, 6, 94),
          y: clamp(meta.anchor.y + Math.sin(angle) * ringR, 8, 92),
          pinned: false,
        });
      }
    }

    // Relaxation pass giving generous breathing room between every star while preserving distinct clusters
    const allIds = skillsList.map((s) => s.id);
    const catOfId = new Map<string, CoreCategoryId>();
    for (const s of skillsList) {
      const catId: CoreCategoryId =
        s.category && s.category in CATEGORY_CONFIG ? s.category : 'tooling';
      catOfId.set(s.id, catId);
    }

    for (let iter = 0; iter < 65; iter++) {
      for (let i = 0; i < allIds.length; i++) {
        const idA = allIds[i];
        const pA = posMap.get(idA)!;
        if (pA.pinned) continue;
        const catA = catOfId.get(idA)!;
        const metaA = CATEGORY_CONFIG[catA];

        let fx = (metaA.anchor.x - pA.x) * 0.045;
        let fy = (metaA.anchor.y - pA.y) * 0.045;

        // Keep outer constellations clearly separated from the central Java / Spring Boot hub
        if (catA !== 'languages') {
          const dcx = pA.x - 50;
          const dcy = pA.y - 50;
          const dc = Math.hypot(dcx, dcy) || 0.01;
          if (dc < 22) {
            const push = (22 - dc) * 0.3;
            fx += (dcx / dc) * push;
            fy += (dcy / dc) * push;
          }
        }

        // Wide pairwise star separation so stars & halos never look cramped
        for (let j = 0; j < allIds.length; j++) {
          if (i === j) continue;
          const pB = posMap.get(allIds[j])!;
          const dx = pA.x - pB.x;
          const dy = pA.y - pB.y;
          const dist = Math.hypot(dx, dy) || 0.01;
          const minSep = catA === catOfId.get(allIds[j]) ? 11.2 : 15.0;
          if (dist < minSep) {
            const force = ((minSep - dist) / minSep) * 2.5;
            fx += (dx / dist) * force;
            fy += (dy / dist) * force;
          }
        }

        pA.x = clamp(pA.x + fx, 6, 94);
        pA.y = clamp(pA.y + fy, 8, 92);

        const fromAnchorX = pA.x - metaA.anchor.x;
        const fromAnchorY = pA.y - metaA.anchor.y;
        const fromAnchor = Math.hypot(fromAnchorX, fromAnchorY);
        if (fromAnchor > metaA.spread + 1.5) {
          const ratio = (metaA.spread + 1.5) / fromAnchor;
          pA.x = metaA.anchor.x + fromAnchorX * ratio;
          pA.y = metaA.anchor.y + fromAnchorY * ratio;
        }
      }
    }

    const resolvedNodes: ResolvedConstellationNode[] = skillsList.map((skill, idx) => {
      const catId = catOfId.get(skill.id)!;
      const meta = CATEGORY_CONFIG[catId];
      const pos = posMap.get(skill.id)!;
      const experienceIds = skill.experienceIds ?? [];
      const projectIds = skill.projectIds ?? [];
      const rolesCount = experienceIds.length;
      const projectsCount = projectIds.length;
      const usageCount = rolesCount + projectsCount;
      const norm = clamp((usageCount - minUsage) / Math.max(1, maxUsage - minUsage), 0, 1);

      const sizePx = Math.round(14 + norm * 25);
      const brightness = Number((0.58 + norm * 0.42).toFixed(2));
      const spike = usageCount >= Math.max(5, maxUsage - 1);

      for (const targetId of skill.links || []) {
        if (!knownIds.has(targetId)) {
          warnings.push(
            `[SkillConstellation] Skill "${skill.id}" links to missing id "${targetId}" — ignoring.`
          );
        }
      }

      return {
        id: skill.id,
        name: skill.name,
        label: skill.constellationLabel || skill.name,
        category: catId,
        categoryMeta: meta,
        x: pos.x,
        y: pos.y,
        starDef: resolveStarType(meta.starType),
        sizePx,
        brightness,
        spike,
        showStaticLabel: false,
        showMobileLabel: false,
        labelSide: 'bottom',
        rolesCount,
        projectsCount,
        usageCount,
        experienceIds,
        projectIds,
        note: skill.note || '',
        twinkleDur: `${(3.6 + seededUnit(idx + 5, 91) * 3.4).toFixed(2)}s`,
        twinkleDelay: `${(-seededUnit(idx + 5, 107) * 5).toFixed(2)}s`,
      };
    });

    // Collision-checked persistent labels for top brightest stars only (others reveal on hover/tap)
    const rankedNodes = [...resolvedNodes].sort((a, b) => {
      if (b.usageCount !== a.usageCount) return b.usageCount - a.usageCount;
      if (a.id === 'java' || a.id === 'spring') return -1;
      if (b.id === 'java' || b.id === 'spring') return 1;
      return a.name.localeCompare(b.name);
    });

    // Pick clear 'bottom' or 'top' label side so top hubs never cover adjacent stars or labels
    const acceptedDesktop: ResolvedConstellationNode[] = [];
    const testAngles = [0, 0.785, 1.57, 2.356, 3.14, 3.927, 4.712, 5.497];

    const checkSideClear = (
      candidate: ResolvedConstellationNode,
      side: 'top' | 'bottom',
      againstAccepted: ResolvedConstellationNode[]
    ): boolean => {
      const offsetY = side === 'bottom' ? 4.8 : -4.8;
      for (const ang of testAngles) {
        const pc = rotatePos(candidate.x, candidate.y, ang);
        const labelX = pc.rx;
        const labelY = pc.ry + offsetY;

        for (const other of againstAccepted) {
          const po = rotatePos(other.x, other.y, ang);
          const otherLabelY = po.ry + (other.labelSide === 'bottom' ? 4.8 : -4.8);
          if (Math.abs(labelX - po.rx) < 13.5 && Math.abs(labelY - otherLabelY) < 6.4) {
            return false;
          }
          if (Math.hypot(labelX - po.rx, labelY - po.ry) < 7.5) {
            return false;
          }
        }

        for (const anyNode of resolvedNodes) {
          if (anyNode.id === candidate.id) continue;
          const pa = rotatePos(anyNode.x, anyNode.y, ang);
          if (Math.abs(labelX - pa.rx) < 8.5 && Math.abs(labelY - pa.ry) < 4.5) {
            return false;
          }
        }
      }
      return true;
    };

    // Place core center pair first on opposite sides so they never overlap even on 360px mobile
    for (const coreId of ['java', 'spring']) {
      const coreNode = resolvedNodes.find((n) => n.id === coreId);
      if (!coreNode) continue;
      coreNode.labelSide = coreId === 'java' ? 'top' : 'bottom';
      coreNode.showStaticLabel = true;
      coreNode.showMobileLabel = true;
      acceptedDesktop.push(coreNode);
    }

    for (const candidate of rankedNodes) {
      if (candidate.id === 'java' || candidate.id === 'spring') continue;
      if (candidate.usageCount < 3 && acceptedDesktop.length >= 5) continue;
      if (acceptedDesktop.length >= 7) break;

      const bottomOk = checkSideClear(candidate, 'bottom', acceptedDesktop);
      const topOk = !bottomOk && checkSideClear(candidate, 'top', acceptedDesktop);
      if (bottomOk || topOk) {
        candidate.labelSide = bottomOk ? 'bottom' : 'top';
        candidate.showStaticLabel = true;
        if (acceptedDesktop.length < 4 && Math.abs(candidate.x - 50) < 28) {
          candidate.showMobileLabel = true;
        }
        acceptedDesktop.push(candidate);
      }
    }

    const nodeById = new Map(resolvedNodes.map((n) => [n.id, n]));
    const edgeMap = new Map<string, ConstellationEdge>();
    let highestShared = 1;

    const addEdge = (a: ResolvedConstellationNode, b: ResolvedConstellationNode, isManual: boolean) => {
      if (a.id === b.id) return;
      const key = a.id < b.id ? `${a.id}::${b.id}` : `${b.id}::${a.id}`;
      const shared =
        countShared(a.experienceIds, b.experienceIds) +
        countShared(a.projectIds, b.projectIds);
      if (shared > highestShared) highestShared = shared;
      const existing = edgeMap.get(key);
      if (existing) {
        existing.isManual = existing.isManual || isManual;
        return;
      }
      edgeMap.set(key, {
        key,
        a,
        b,
        sharedCount: shared,
        isManual,
        sameCategory: a.category === b.category,
      });
    };

    for (const skill of skillsList) {
      const a = nodeById.get(skill.id);
      if (!a) continue;
      for (const targetId of skill.links || []) {
        const b = nodeById.get(targetId);
        if (b) addEdge(a, b, true);
      }
    }

    for (const catId of CATEGORY_ORDER) {
      const catNodes = resolvedNodes.filter((n) => n.category === catId);
      if (catNodes.length < 2) continue;

      const inTree = new Set<string>([catNodes[0].id]);
      while (inTree.size < catNodes.length) {
        let bestPair: [ResolvedConstellationNode, ResolvedConstellationNode] | null = null;
        let bestScore = -Infinity;

        for (const u of catNodes) {
          if (!inTree.has(u.id)) continue;
          for (const v of catNodes) {
            if (inTree.has(v.id)) continue;
            const shared =
              countShared(u.experienceIds, v.experienceIds) +
              countShared(u.projectIds, v.projectIds);
            const dist = Math.hypot(u.x - v.x, u.y - v.y);
            const score = shared * 15 - dist;
            if (score > bestScore) {
              bestScore = score;
              bestPair = [u, v];
            }
          }
        }
        if (!bestPair) break;
        addEdge(bestPair[0], bestPair[1], false);
        inTree.add(bestPair[1].id);
      }

      for (const u of catNodes) {
        let bestNeighbor: ResolvedConstellationNode | null = null;
        let bestShared = 1;
        for (const v of catNodes) {
          if (u.id === v.id) continue;
          const shared =
            countShared(u.experienceIds, v.experienceIds) +
            countShared(u.projectIds, v.projectIds);
          if (shared > bestShared) {
            bestShared = shared;
            bestNeighbor = v;
          }
        }
        if (bestNeighbor) addEdge(u, bestNeighbor, false);
      }
    }

    for (let i = 0; i < resolvedNodes.length; i++) {
      for (let j = i + 1; j < resolvedNodes.length; j++) {
        const a = resolvedNodes[i];
        const b = resolvedNodes[j];
        if (a.category === b.category) continue;
        const shared =
          countShared(a.experienceIds, b.experienceIds) +
          countShared(a.projectIds, b.projectIds);
        if (shared >= 5) {
          addEdge(a, b, false);
        }
      }
    }

    const catLabels = CATEGORY_ORDER.map((catId) => CATEGORY_CONFIG[catId]);

    return {
      nodes: resolvedNodes,
      edges: Array.from(edgeMap.values()),
      categoryLabels: catLabels,
      missingLinkWarnings: warnings,
      maxShared: highestShared,
    };
  }, []);

  useEffect(() => {
    for (const msg of missingLinkWarnings) {
      console.warn(msg);
    }
  }, [missingLinkWarnings]);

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

      for (const cat of categoryLabels) {
        const el = catLabelRefs.current[cat.id];
        if (el) {
          const p = rotatePos(cat.labelAnchor.x, cat.labelAnchor.y, theta);
          el.style.left = `${p.rx.toFixed(3)}%`;
          el.style.top = `${p.ry.toFixed(3)}%`;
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
        const targetVel = hoveredRef.current || selectedId ? 0 : BASE_IDLE_VELOCITY;
        const damping = hoveredRef.current || selectedId ? 0.16 : 0.04;
        velocityRef.current += (targetVel - velocityRef.current) * damping;
        thetaRef.current += velocityRef.current * dt;
      }

      applyPositions(thetaRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [nodes, edges, categoryLabels, reduced, selectedId]);

  const relatedToFocus = useMemo(() => {
    const map = new Map<string, Set<string>>();
    for (const node of nodes) map.set(node.id, new Set([node.id]));
    for (const edge of edges) {
      map.get(edge.a.id)?.add(edge.b.id);
      map.get(edge.b.id)?.add(edge.a.id);
    }
    return map;
  }, [nodes, edges]);

  const computeAngle = (clientX: number, clientY: number) => {
    if (!stageRef.current) return 0;
    const rect = stageRef.current.getBoundingClientRect();
    return Math.atan2(
      clientY - (rect.top + rect.height / 2),
      clientX - (rect.left + rect.width / 2)
    );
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
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      if (bgFarRef.current) {
        bgFarRef.current.style.transform = `translate3d(${(nx * 5).toFixed(2)}px, ${(ny * 5).toFixed(2)}px, 0)`;
      }
      if (bgMidRef.current) {
        bgMidRef.current.style.transform = `translate3d(${(nx * 10).toFixed(2)}px, ${(ny * 10).toFixed(2)}px, 0)`;
      }
      if (bgNearRef.current) {
        bgNearRef.current.style.transform = `translate3d(${(nx * 16).toFixed(2)}px, ${(ny * 16).toFixed(2)}px, 0)`;
      }
      stageRef.current.style.transform = `translate3d(${(nx * 8).toFixed(2)}px, ${(ny * 8).toFixed(2)}px, 0)`;
    }
  };

  const endDrag = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const handlePointerLeave = () => {
    endDrag();
    hoveredRef.current = false;
    setHoveredId(null);
    if (stageRef.current) stageRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    if (bgFarRef.current) bgFarRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    if (bgMidRef.current) bgMidRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    if (bgNearRef.current) bgNearRef.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  const focusedNode = focusedId ? nodes.find((n) => n.id === focusedId) ?? null : null;
  const focusedRelatedSet = focusedNode ? relatedToFocus.get(focusedNode.id) : null;

  const focusedExperiences = focusedNode
    ? PROFILE.experience.filter((e) => focusedNode.experienceIds.includes(e.id))
    : [];
  const focusedProjects = focusedNode
    ? PROFILE.projects.filter((p) => focusedNode.projectIds.includes(p.id))
    : [];

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Interactive astrophotography skill constellation"
      className="mx-auto mt-4 w-full max-w-6xl select-none"
    >
      {/* Open Frameless Sky Stage Directly on Website Background (zero card box or border) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={handlePointerLeave}
        onClick={(e) => {
          if (dragStateRef.current.moved) return;
          if ((e.target as HTMLElement).closest('button, a') === null) {
            setSelectedId(null);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setSelectedId(null);
        }}
        className={`relative touch-pan-y ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      >
        {/* Feathered Soft Milky Way Haze & Three Parallax Star Layers (blends into page background) */}
        <div
          aria-hidden="true"
          style={{
            maskImage: 'radial-gradient(ellipse 76% 74% at 50% 50%, black 46%, transparent 98%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 76% 74% at 50% 50%, black 46%, transparent 98%)',
          }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Soft Milky Way Nebula Dust Band matched cleanly to Light & Dark theme */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: isLight
                ? [
                    'radial-gradient(ellipse 62% 38% at 50% 50%, rgba(251, 191, 36, 0.14), transparent 68%)',
                    'radial-gradient(ellipse 84% 42% at 48% 50%, rgba(91, 75, 255, 0.12), transparent 72%)',
                    'radial-gradient(ellipse 68% 34% at 26% 68%, rgba(56, 189, 248, 0.13), transparent 70%)',
                    'radial-gradient(ellipse 68% 32% at 74% 30%, rgba(236, 72, 153, 0.11), transparent 70%)',
                  ].join(', ')
                : [
                    'radial-gradient(ellipse 64% 38% at 50% 48%, rgba(251, 191, 36, 0.12), transparent 68%)',
                    'radial-gradient(ellipse 88% 42% at 48% 52%, rgba(91, 75, 255, 0.24), transparent 72%)',
                    'radial-gradient(ellipse 74% 34% at 28% 70%, rgba(56, 189, 248, 0.15), transparent 70%)',
                    'radial-gradient(ellipse 74% 32% at 72% 30%, rgba(236, 72, 153, 0.15), transparent 70%)',
                  ].join(', '),
            }}
          />

          {/* Three Parallax Faint Background Star Layers */}
          <div
            ref={bgFarRef}
            className="absolute -inset-4 transition-transform duration-200 ease-out will-change-transform"
          >
            {BG_LAYER_FAR.map((dot) => (
              <span
                key={dot.id}
                style={
                  {
                    left: `${dot.left}%`,
                    top: `${dot.top}%`,
                    width: `${dot.size}px`,
                    height: `${dot.size}px`,
                    backgroundColor: isLight ? dot.lightColor : dot.darkColor,
                    opacity: dot.opacity,
                    '--tw-lo': (dot.opacity * 0.6).toFixed(2),
                    '--tw-hi': dot.opacity.toFixed(2),
                    '--tw-dur': dot.dur,
                    '--tw-delay': dot.delay,
                  } as CSSProperties
                }
                className={`absolute rounded-full ${reduced ? '' : 'animate-astro-twinkle'}`}
              />
            ))}
          </div>

          <div
            ref={bgMidRef}
            className="absolute -inset-4 transition-transform duration-200 ease-out will-change-transform"
          >
            {BG_LAYER_MID.map((dot) => (
              <span
                key={dot.id}
                style={
                  {
                    left: `${dot.left}%`,
                    top: `${dot.top}%`,
                    width: `${dot.size}px`,
                    height: `${dot.size}px`,
                    backgroundColor: isLight ? dot.lightColor : dot.darkColor,
                    opacity: dot.opacity,
                    '--tw-lo': (dot.opacity * 0.55).toFixed(2),
                    '--tw-hi': Math.min(1, dot.opacity + 0.15).toFixed(2),
                    '--tw-dur': dot.dur,
                    '--tw-delay': dot.delay,
                  } as CSSProperties
                }
                className={`absolute rounded-full ${reduced ? '' : 'animate-astro-twinkle'}`}
              />
            ))}
          </div>

          <div
            ref={bgNearRef}
            className="absolute -inset-4 transition-transform duration-200 ease-out will-change-transform"
          >
            {BG_LAYER_NEAR.map((dot) => (
              <span
                key={dot.id}
                style={
                  {
                    left: `${dot.left}%`,
                    top: `${dot.top}%`,
                    width: `${dot.size}px`,
                    height: `${dot.size}px`,
                    backgroundColor: isLight ? dot.lightColor : dot.darkColor,
                    opacity: dot.opacity,
                    '--tw-lo': (dot.opacity * 0.6).toFixed(2),
                    '--tw-hi': Math.min(1, dot.opacity + 0.2).toFixed(2),
                    '--tw-dur': dot.dur,
                    '--tw-delay': dot.delay,
                  } as CSSProperties
                }
                className={`absolute rounded-full ${reduced ? '' : 'animate-astro-twinkle'}`}
              />
            ))}
          </div>
        </div>

        {/* Wide, Spacious Open Constellation Sky */}
        <div className="relative h-[500px] w-full px-4 py-4 sm:h-[600px] sm:px-8 lg:h-[660px]">
          <div
            ref={stageRef}
            className="relative h-full w-full transition-transform duration-150 ease-out will-change-transform"
          >
            {/* Thin Faint Star-Chart Connection Lines */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              {edges.map((edge) => {
                const pa = rotatePos(edge.a.x, edge.a.y, 0);
                const pb = rotatePos(edge.b.x, edge.b.y, 0);
                const strength = clamp(edge.sharedCount / Math.max(1, maxShared), 0.15, 1);

                const touchesFocus =
                  focusedNode !== null &&
                  (edge.a.id === focusedNode.id || edge.b.id === focusedNode.id);

                const catColor = isLight
                  ? edge.a.categoryMeta.lightAccentHex
                  : edge.a.categoryMeta.darkAccentHex;
                const neutralLine = isLight ? '#4f46e5' : '#cbd5e1';

                let strokeOpacity: number;
                let strokeWidth: number;
                let strokeColor: string;

                if (focusedNode) {
                  if (touchesFocus) {
                    strokeOpacity = 0.44 + strength * 0.52;
                    strokeWidth = 1.0 + strength * 1.15;
                    strokeColor = edge.sameCategory ? catColor : neutralLine;
                  } else {
                    strokeOpacity = 0.05;
                    strokeWidth = 0.55;
                    strokeColor = isLight ? '#64748b' : '#94a3b8';
                  }
                } else {
                  strokeOpacity = (isLight ? 0.14 : 0.1) + strength * (isLight ? 0.28 : 0.26);
                  strokeWidth = 0.6 + strength * 0.7;
                  strokeColor = edge.sameCategory ? catColor : neutralLine;
                }

                return (
                  <line
                    key={edge.key}
                    ref={(el) => {
                      lineRefs.current[edge.key] = el;
                    }}
                    x1={`${pa.rx.toFixed(3)}%`}
                    y1={`${pa.ry.toFixed(3)}%`}
                    x2={`${pb.rx.toFixed(3)}%`}
                    y2={`${pb.ry.toFixed(3)}%`}
                    vectorEffect="non-scaling-stroke"
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    strokeOpacity={strokeOpacity}
                    className="transition-[stroke-opacity,stroke-width] duration-200"
                  />
                );
              })}
            </svg>

            {/* Faint Constellation Category Names rotating cleanly beside each cluster */}
            {categoryLabels.map((cat) => {
              const p = rotatePos(cat.labelAnchor.x, cat.labelAnchor.y, 0);
              const dimmed = focusedNode !== null && focusedNode.category !== cat.id;
              return (
                <span
                  key={cat.id}
                  ref={(el) => {
                    catLabelRefs.current[cat.id] = el;
                  }}
                  aria-hidden="true"
                  style={{
                    left: `${p.rx.toFixed(3)}%`,
                    top: `${p.ry.toFixed(3)}%`,
                    color: isLight ? cat.lightAccentHex : cat.darkAccentHex,
                  }}
                  className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap transition-opacity duration-200 sm:text-[10.5px] ${
                    dimmed ? 'opacity-20' : 'opacity-65'
                  }`}
                >
                  {cat.shortName}
                </span>
              );
            })}

            {/* Astrophotography Skill Stars */}
            {nodes.map((node) => {
              const initialPos = rotatePos(node.x, node.y, 0);
              const isFocused = focusedNode?.id === node.id;
              const isRelated = focusedRelatedSet ? focusedRelatedSet.has(node.id) : false;
              const isDimmed = focusedNode !== null && !isFocused && !isRelated;

              const spriteUrl = spritesReady
                ? getCachedGlowSprite(node.starDef.id, theme, true)
                : null;

              const showLabelNow = isFocused || (!focusedNode && node.showStaticLabel);

              return (
                <button
                  key={node.id}
                  ref={(el) => {
                    nodeRefs.current[node.id] = el;
                  }}
                  type="button"
                  onMouseEnter={() => {
                    hoveredRef.current = true;
                    setHoveredId(node.id);
                  }}
                  onMouseLeave={() => {
                    hoveredRef.current = false;
                    setHoveredId((prev) => (prev === node.id ? null : prev));
                  }}
                  onFocus={() => {
                    hoveredRef.current = true;
                    setHoveredId(node.id);
                  }}
                  onBlur={() => {
                    hoveredRef.current = false;
                    setHoveredId((prev) => (prev === node.id ? null : prev));
                  }}
                  onClick={() => {
                    if (dragStateRef.current.moved) return;
                    setSelectedId((prev) => (prev === node.id ? null : node.id));
                  }}
                  style={
                    {
                      left: `${initialPos.rx.toFixed(3)}%`,
                      top: `${initialPos.ry.toFixed(3)}%`,
                      '--tw-lo': (node.brightness * 0.85).toFixed(2),
                      '--tw-hi': '1',
                      '--tw-dur': node.twinkleDur,
                      '--tw-delay': node.twinkleDelay,
                    } as CSSProperties
                  }
                  aria-pressed={isFocused}
                  aria-label={`${node.name} — ${node.categoryMeta.shortName}, used in ${node.rolesCount} roles and ${node.projectsCount} projects`}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-[opacity,transform] duration-200 ${
                    isFocused
                      ? 'z-30 scale-115 opacity-100'
                      : isRelated
                        ? 'z-20 scale-105 opacity-100'
                        : isDimmed
                          ? 'z-0 scale-95 opacity-16'
                          : 'z-10 opacity-100 hover:scale-110'
                  }`}
                >
                  <span className={reduced || isFocused ? '' : 'animate-astro-twinkle'}>
                    {node.starDef.render({
                      theme,
                      reduced: Boolean(reduced),
                      spriteUrl,
                      sizePx: node.sizePx,
                      astro: true,
                      brightness: node.brightness,
                      spike: node.spike,
                    })}
                  </span>

                  {showLabelNow && (
                    <span
                      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-semibold whitespace-nowrap transition-opacity duration-150 sm:text-[10.5px] ${
                        node.labelSide === 'top' && !isFocused
                          ? 'bottom-[calc(100%+5px)]'
                          : 'top-[calc(100%+5px)]'
                      } ${
                        isFocused
                          ? 'border-white/60 bg-gradient-to-r from-coral via-berry to-accent text-white shadow-sm'
                          : `${node.showMobileLabel ? 'inline-block' : 'hidden sm:inline-block'} border-black/12 bg-white/90 text-ink shadow-xs dark:border-white/18 dark:bg-[#0d0a24]/85 dark:text-chalk`
                      }`}
                    >
                      {node.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hover / Tap Skill Detail Card (only appears when inspecting a star, keeping sky open) */}
      {focusedNode && (
        <div className="mx-auto mt-3 max-w-2xl rounded-2xl bg-gradient-to-r from-coral/55 via-berry/45 to-sky/55 p-[1.5px] shadow-md">
          <div className="flex flex-col gap-2.5 rounded-[14.5px] bg-white/95 px-4 py-3 text-left text-ink sm:flex-row sm:items-center sm:justify-between dark:bg-[#0d0a24]/95 dark:text-chalk">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: isLight
                      ? focusedNode.categoryMeta.lightAccentHex
                      : focusedNode.categoryMeta.darkAccentHex,
                  }}
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                />
                <span className="text-sm font-bold text-ink dark:text-chalk">
                  {focusedNode.name}
                </span>
                <span className="rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-medium text-accent dark:border-sky/30 dark:bg-sky/12 dark:text-sky">
                  {focusedNode.categoryMeta.shortName}
                </span>
                <span className="font-mono text-[10.5px] text-black/60 dark:text-white/65">
                  {focusedNode.rolesCount} {focusedNode.rolesCount === 1 ? 'role' : 'roles'} ·{' '}
                  {focusedNode.projectsCount}{' '}
                  {focusedNode.projectsCount === 1 ? 'project' : 'projects'}
                </span>
              </div>
              {focusedNode.note && (
                <p className="mt-1 max-w-[65ch] text-xs text-black/70 dark:text-slate-300/90">
                  {focusedNode.note}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {focusedExperiences.map((exp) => (
                <Link
                  key={exp.id}
                  href={`/experience#exp-${exp.id}`}
                  className="inline-flex items-center gap-1 rounded-full border border-coral/35 bg-coral/10 px-2.5 py-1 font-mono text-[10.5px] font-medium text-coral transition-colors hover:bg-coral/18 dark:border-sunny/35 dark:bg-sunny/12 dark:text-sunny"
                >
                  <span>{exp.company.split(' ')[0]}</span>
                  <FiArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              ))}
              {focusedProjects.map((proj) => (
                <Link
                  key={proj.id}
                  href={`/projects?open=${proj.id}`}
                  className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[10.5px] font-medium text-accent transition-colors hover:bg-accent/18 dark:border-sky/35 dark:bg-sky/12 dark:text-sky"
                >
                  <span>{proj.title.split(' ').slice(0, 2).join(' ')}</span>
                  <FiArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              ))}
              {selectedId && (
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close skill details"
                  className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-black/12 bg-paper text-black/60 hover:text-ink dark:border-white/15 dark:bg-white/10 dark:text-slate-300 dark:hover:text-white"
                >
                  <FiX className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Open Floating Star-Chart Legend Directly Below Sky */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[10.5px] text-black/65 dark:text-white/70">
        <span
          className="inline-flex items-center gap-1.5"
          title="Star size reflects total roles and projects"
        >
          <span className="inline-flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-900/55 dark:bg-white/60" />
            <span className="h-2 w-2 rounded-full bg-indigo-900/75 dark:bg-white/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-950 dark:bg-white" />
          </span>
          <span>Bigger = used more</span>
        </span>

        <span className="inline-flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1" aria-hidden="true">
            {categoryLabels.map((cat) => (
              <span
                key={cat.id}
                title={cat.shortName}
                style={{ backgroundColor: isLight ? cat.lightAccentHex : cat.darkAccentHex }}
                className="h-2 w-2 rounded-full"
              />
            ))}
          </span>
          <span>Color = category</span>
        </span>

        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="inline-flex items-center gap-1">
            <span className="h-[1px] w-3 bg-indigo-900/35 dark:bg-white/35" />
            <span className="h-[1.5px] w-3 bg-indigo-900/85 dark:bg-white/85" />
          </span>
          <span>Line = used together</span>
        </span>

        <span className="hidden opacity-75 sm:inline">
          Drag sky to spin · Hover or tap any star
        </span>
      </div>
    </motion.div>
  );
}
