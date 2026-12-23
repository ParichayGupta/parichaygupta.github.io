import type { Metadata } from 'next';
import { AboutClient } from '@/components/pages/AboutClient';

export const metadata: Metadata = {
  title: 'About — Parichay Gupta',
};

export default function AboutPage() {
  return <AboutClient />;
}
