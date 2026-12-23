import type { Metadata } from 'next';
import { ContactClient } from '@/components/pages/ContactClient';

export const metadata: Metadata = {
  title: 'Contact — Parichay Gupta',
};

export default function ContactPage() {
  return <ContactClient />;
}
