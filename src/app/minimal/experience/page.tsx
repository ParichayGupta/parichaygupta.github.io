import type { Metadata } from 'next';
import { MinimalExperienceView } from '@/components/minimal/MinimalSubpages';

export const metadata: Metadata = {
  title: 'Parichay Gupta — Minimal Experience',
};

export default function MinimalExperiencePage() {
  return <MinimalExperienceView />;
}
