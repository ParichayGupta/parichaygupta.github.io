import type { Metadata } from 'next';
import { ExploreClient } from '@/components/pages/ExploreClient';

export const metadata: Metadata = {
  title: 'Galaxy Wall — Parichay Gupta',
};

export default function ExplorePage() {
  return <ExploreClient />;
}
