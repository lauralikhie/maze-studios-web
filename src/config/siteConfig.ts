import type { SiteConfig } from '@/types/site';

/**
 * Centralized agency configuration.
 * Update contact, WhatsApp, pricing, and social details here.
 */
export const siteConfig: SiteConfig = {
  agency: {
    name: 'Maze Studio',
    shortName: 'MAZE',
    tagline: 'Digital Product & Web Engineering Studio',
    description:
      'We build modern, high-performance websites that help businesses establish credibility, attract customers, and grow online.',
    isPlaceholderBranding: false,
  },
  contact: {
    email: 'hello@youragency-placeholder.com',
    phone: '+91 [PHONE_NUMBER]',
    whatsappNumber: '910000000000', // Replace with actual WhatsApp number (country code + digits)
    whatsappDefaultMessage:
      "Hi, I'm interested in getting a website developed for my business. Could you share more details?",
    location: 'India',
  },
  socials: {
    instagram: 'https://instagram.com/youragency-placeholder',
    linkedin: 'https://linkedin.com/company/youragency-placeholder',
  },
  seo: {
    siteUrl: 'https://youragency-placeholder.com',
    defaultTitle: 'Maze Studio — Modern Websites for Growing Businesses',
    defaultDescription:
      'We build modern, high-performance websites that help businesses establish credibility, attract customers, and grow online.',
    ogImage: '/og-preview.png',
  },
  pricing: {
    currencySymbol: '₹',
    starterPlaceholder: '₹[PRICE]',
    businessPlaceholder: '₹[PRICE]',
    ecommercePlaceholder: '₹[PRICE]',
  },
  api: {
    leadFormEndpoint: '', // Configure Web3Forms / Formspree endpoint in Phase 5
    futureBackendBaseUrl: '', // Reserved for future Spring Boot API integration
  },
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${message}`;
}
