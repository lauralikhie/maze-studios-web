import { useState } from 'react';
import { MainLayout } from '@/layouts/MainLayout';
import { HeroSection } from '@/components/sections/HeroSection';
import { CinematicShowcaseSection } from '@/components/sections/CinematicShowcaseSection';
import { ValuePropositionSection } from '@/components/sections/ValuePropositionSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { PortfolioSection } from '@/components/portfolio/PortfolioSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { WhyChooseUsSection } from '@/components/sections/WhyChooseUsSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { siteConfig } from '@/config/siteConfig';

export function Home() {
  const [selectedPackage, setSelectedPackage] = useState<string>('Business Website');

  useDocumentMeta({
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    path: '/',
  });

  return (
    <MainLayout>
      <HeroSection />
      <CinematicShowcaseSection />
      <ValuePropositionSection />
      <ServicesSection onSelectPackage={setSelectedPackage} />
      <PortfolioSection />
      <ProcessSection />
      <WhyChooseUsSection />
      <PricingSection onSelectPackage={setSelectedPackage} />
      <FaqSection />
      <ContactSection selectedPackage={selectedPackage} />
    </MainLayout>
  );
}
