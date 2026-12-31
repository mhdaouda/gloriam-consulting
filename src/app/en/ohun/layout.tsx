import '@/features/ohun/config/ohun.css';
import { OhunLocaleProvider } from '@/features/ohun/components/OhunLocaleContext';

export default function EnOhunLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <OhunLocaleProvider forcedLocale="en">{children}</OhunLocaleProvider>;
}
