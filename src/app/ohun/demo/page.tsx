import type { Metadata } from 'next';
import { OhunDemoWorkspace } from '@/features/ohun/components/OhunDemoWorkspace';

export const metadata: Metadata = {
  title: 'Ohun — Démo interactive | Gloriam Consulting',
  description:
    'Explorez les 3 vues (Professionnel, Particulier Organisateur, Héritier) sur un dossier de succession fictif stocké localement dans votre navigateur.',
};

export default function OhunDemoPage() {
  return <OhunDemoWorkspace />;
}
