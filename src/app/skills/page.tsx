import type { Metadata } from 'next';
import { SkillsClient } from '@/components/pages/SkillsClient';

export const metadata: Metadata = {
  title: 'Skills — Parichay Gupta',
};

export default function SkillsPage() {
  return <SkillsClient />;
}
