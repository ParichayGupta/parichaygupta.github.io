import type { Metadata } from 'next';
import { MinimalExploreView } from '@/components/minimal/MinimalSubpages';

export const metadata: Metadata = {
  title: 'Parichay Gupta — Blueprint Index',
};

export default function MinimalExplorePage() {
  return <MinimalExploreView />;
}
