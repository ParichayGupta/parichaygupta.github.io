'use client';

import { useRef, useState, useEffect, type ComponentPropsWithoutRef, type ElementType, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const motionComponentCache = new WeakMap<object, any>();

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getMotionComponent(as: ElementType): any {
  if (typeof as === 'string') {
    return (motion as unknown as Record<string, ElementType>)[as] || motion.button;
  }
  if (!motionComponentCache.has(as)) {
    motionComponentCache.set(as, motion.create(as));
  }
  return motionComponentCache.get(as);
}

type MagneticButtonProps<T extends ElementType = 'button'> = {
  children: ReactNode;
  className?: string;
  as?: T;
  strength?: number;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>;

export function MagneticButton<T extends ElementType = 'button'>({
  children,
  className = '',
  as,
  strength = 0.28,
  ...props
}: MagneticButtonProps<T>) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCanHover(window.matchMedia('(pointer: fine)').matches);
    }
  }, []);

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (reduced || !canHover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const Component = getMotionComponent(as ?? 'button');

  return (
    <Component
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      animate={reduced ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 20, mass: 0.4 }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}
