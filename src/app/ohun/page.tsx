import type { Metadata } from 'next';
import { OhunLanding } from '@/features/ohun/components/OhunLanding';

export const metadata: Metadata = {
  title: 'Ohun — Transparence successorale | Gloriam Consulting',
  description:
    'Tout recenser, tout justifier, tout confirmer — sereinement. Démo interactive bilingue FR/EN pour les professionnels et les familles.',
};

export default function OhunPage() {
  return <OhunLanding />;
}
