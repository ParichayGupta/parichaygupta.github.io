import type { Metadata } from 'next';
import { MinimalAboutView } from '@/components/minimal/MinimalSubpages';

export const metadata: Metadata = {
  title: 'Parichay Gupta — Minimal About',
};

export default function MinimalAboutPage() {
  return <MinimalAboutView />;
}
