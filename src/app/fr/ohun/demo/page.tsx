import type { Metadata } from 'next';
import { OhunDemoWorkspace } from '@/features/ohun/components/OhunDemoWorkspace';

export const metadata: Metadata = {
  title: 'Ohun — Démo interactive | Gloriam Consulting',
  description:
    'Testez l’inventaire actif/passif, les distributions, les preuves et les confirmations horodatées avec données locales fictives.',
};

export default function FrOhunDemoPage() {
  return <OhunDemoWorkspace />;
}
