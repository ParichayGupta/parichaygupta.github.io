'use client';

import { SpaceWarpField } from '@/components/SpaceWarpBars';

/**
 * Subtle ambient cosmic dust stars & drifting warp-bars layered gently behind
 * pages so the space motif runs everywhere without altering card readability.
 */
export function SpaceAmbience() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-25 dark:opacity-40"
    >
      <SpaceWarpField variant="ambient" />
    </div>
  );
}
