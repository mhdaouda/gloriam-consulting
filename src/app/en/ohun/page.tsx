import type { Metadata } from 'next';
import { OhunLanding } from '@/features/ohun/components/OhunLanding';

export const metadata: Metadata = {
  title: 'Ohun — Estate Transparency | Gloriam Consulting',
  description:
    'Record everything, verify everything, confirm everything — with peace of mind. Documentation and traceability platform for professionals and families.',
};

export default function EnOhunPage() {
  return <OhunLanding />;
}
