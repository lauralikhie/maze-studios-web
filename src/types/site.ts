export interface NavItem {
  label: string;
  href: string;
  isSection?: boolean;
}

export interface SocialLinks {
  instagram: string;
  linkedin: string;
  github?: string;
}

export interface ContactConfig {
  email: string;
  phone: string;
  whatsappNumber: string; // E.164 digits without '+', e.g. '919876543210'
  whatsappDefaultMessage: string;
  location: string;
}

export interface AgencyBranding {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  isPlaceholderBranding: boolean;
}

export interface SiteConfig {
  agency: AgencyBranding;
  contact: ContactConfig;
  socials: SocialLinks;
  seo: {
    siteUrl: string;
    defaultTitle: string;
    defaultDescription: string;
    ogImage: string;
  };
  pricing: {
    currencySymbol: string;
    starterPlaceholder: string;
    businessPlaceholder: string;
    ecommercePlaceholder: string;
  };
  api: {
    leadFormEndpoint: string;
    futureBackendBaseUrl: string;
  };
}
