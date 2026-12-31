import type { Metadata } from 'next';
import { OhunLanding } from '@/features/ohun/components/OhunLanding';

export const metadata: Metadata = {
  title: 'Ohun — Transparence successorale | Gloriam Consulting',
  description:
    'Tout recenser, tout justifier, tout confirmer — sereinement. Plateforme de suivi documentaire pour notaires, avocats et familles autonomes.',
};

export default function FrOhunPage() {
  return <OhunLanding />;
}
