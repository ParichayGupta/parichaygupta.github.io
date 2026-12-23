import type { Metadata } from 'next';
import { MinimalProjectsView } from '@/components/minimal/MinimalSubpages';

export const metadata: Metadata = {
  title: 'Parichay Gupta — Minimal Projects',
};

export default function MinimalProjectsPage() {
  return <MinimalProjectsView />;
}
