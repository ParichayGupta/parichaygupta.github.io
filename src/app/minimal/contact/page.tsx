import type { Metadata } from 'next';
import { MinimalContactView } from '@/components/minimal/MinimalSubpages';

export const metadata: Metadata = {
  title: 'Parichay Gupta — Minimal Contact',
};

export default function MinimalContactPage() {
  return <MinimalContactView />;
}
