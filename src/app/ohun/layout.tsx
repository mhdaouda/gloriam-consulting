import '@/features/ohun/config/ohun.css';
import { OhunLocaleProvider } from '@/features/ohun/components/OhunLocaleContext';

export default function OhunRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <OhunLocaleProvider>{children}</OhunLocaleProvider>;
}
