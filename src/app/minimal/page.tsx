import type { Metadata } from 'next';
import { MinimalClient } from '@/components/pages/MinimalClient';

export const metadata: Metadata = {
  title: 'Parichay Gupta — Minimal',
  description:
    'Minimal portfolio view for Parichay Gupta — Full Stack Engineer / SDE.',
};

export default function MinimalPage() {
  return <MinimalClient />;
}
