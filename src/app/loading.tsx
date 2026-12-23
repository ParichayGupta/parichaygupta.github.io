import { CosmicBarLoader } from '@/components/SpaceWarpBars';

export default function Loading() {
  return (
    <div className="bg-notebook-grid flex min-h-[60vh] items-center justify-center px-4">
      <div className="sticker-shadow rounded-3xl border border-black/12 bg-white/95 px-6 py-5 dark:border-white/15 dark:bg-obsidian-elevated/95">
        <CosmicBarLoader label="Entering next orbit..." />
      </div>
    </div>
  );
}
