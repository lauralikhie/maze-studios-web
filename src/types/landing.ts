export interface ValueBenefit {
  number: string;
  title: string;
  description: string;
  outcome: string;
}

export interface ServicePackage {
  id: 'starter' | 'business' | 'ecommerce';
  code: string;
  name: string;
  audience: string;
  description: string;
  pricePlaceholder: string;
  regularPrice?: string;
  timeline: string;
  scopeSummary: string;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface DemoShowcaseItem {
  id: 'dental' | 'restaurant' | 'real-estate';
  label: string;
  route: string;
  category: string;
  title: string;
  summary: string;
  highlights: string[];
  palette: {
    bg: string;
    accent: string;
    surface: string;
  };
  desktopImage: string;
  mobileImage: string;
  desktopAlt: string;
  mobileAlt: string;
  previewDomain: string;
  previewHeadline: string;
  previewSubcopy: string;
  previewCta: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
