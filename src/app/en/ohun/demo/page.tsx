import type { Metadata } from 'next';
import { OhunDemoWorkspace } from '@/features/ohun/components/OhunDemoWorkspace';

export const metadata: Metadata = {
  title: 'Ohun — Interactive Demo | Gloriam Consulting',
  description:
    'Explore all 3 perspectives (Professional, Family Organizer, Heir) on a fictional estate dossier stored strictly in your browser.',
};

export default function EnOhunDemoPage() {
  return <OhunDemoWorkspace />;
}
