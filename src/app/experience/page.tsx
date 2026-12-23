import type { Metadata } from 'next';
import { ExperienceClient } from '@/components/pages/ExperienceClient';

export const metadata: Metadata = {
  title: 'Experience — Parichay Gupta',
};

export default function ExperiencePage() {
  return <ExperienceClient />;
}
