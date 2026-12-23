import type { Metadata } from 'next';
import { MinimalSkillsView } from '@/components/minimal/MinimalSubpages';

export const metadata: Metadata = {
  title: 'Parichay Gupta — Minimal Skills',
};

export default function MinimalSkillsPage() {
  return <MinimalSkillsView />;
}
