import '@/features/ohun/config/ohun.css';
import { OhunLocaleProvider } from '@/features/ohun/components/OhunLocaleContext';

export default function FrOhunLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <OhunLocaleProvider forcedLocale="fr">{children}</OhunLocaleProvider>;
}
