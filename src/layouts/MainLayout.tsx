import type { ReactNode } from 'react';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { WhatsAppFloatingButton } from '@/components/common/WhatsAppFloatingButton';
import { ScrollProgressLine } from '@/components/animations/ScrollProgressLine';
import { useLenis } from '@/hooks/useLenis';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  useLenis(true);

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <ScrollProgressLine />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
