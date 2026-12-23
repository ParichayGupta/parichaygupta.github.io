import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ProjectsClient } from '@/components/pages/ProjectsClient';
import { CosmicBarLoader } from '@/components/SpaceWarpBars';

export const metadata: Metadata = {
  title: 'Projects — Parichay Gupta',
};

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-notebook-grid flex min-h-[55vh] items-center justify-center px-4">
          <div className="sticker-shadow rounded-3xl border border-black/10 bg-white px-6 py-4 dark:border-white/15 dark:bg-obsidian-elevated">
            <CosmicBarLoader label="Loading system architectures..." />
          </div>
        </div>
      }
    >
      <ProjectsClient />
    </Suspense>
  );
}
