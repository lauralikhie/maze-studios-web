import { siteConfig } from '@/config/siteConfig';
import type {
  DemoShowcaseItem,
  FaqItem,
  ProcessStep,
  ServicePackage,
  ValueBenefit,
  WhyChooseUsItem,
} from '@/types/landing';

export const valuePropositionData = {
  eyebrow: 'WHY A PROFESSIONAL WEBSITE MATTERS',
  headline: 'Your Next Customer Is Already Looking Online.',
  intro:
    'Before a customer visits your store, books a clinic appointment, or calls your office, they search for you online. A slow, outdated, or missing website quietly sends ready buyers to competitors.',
  benefits: [
    {
      number: '01',
      title: 'BUILD TRUST',
      description:
        'A professional website helps establish credibility and gives potential customers confidence in your business.',
      outcome: 'First-impression authority',
    },
    {
      number: '02',
      title: 'REACH MORE CUSTOMERS',
      description:
        'Give people an accessible way to discover your business, services, products, and contact information.',
      outcome: '24/7 discoverability',
    },
    {
      number: '03',
      title: 'GENERATE MORE ENQUIRIES',
      description:
        'Make it easy for potential customers to contact you, book appointments, request quotations, and purchase products.',
      outcome: 'Direct lead conversion',
    },
  ] satisfies ValueBenefit[],
};

export const servicePackagesData: ServicePackage[] = [
  {
    id: 'starter',
    code: 'PACKAGE A',
    name: 'Starter Website',
    audience: 'For small businesses and individuals',
    description:
      'A focused, high-craft single-page presence designed to introduce your business clearly and convert visitors via WhatsApp or direct contact.',
    pricePlaceholder: siteConfig.pricing.starterPlaceholder,
    features: [
      'Single-page responsive website',
      'Professional UI design',
      'Business introduction',
      'Services section',
      'Contact information',
      'WhatsApp integration',
      'Basic SEO',
      'Mobile optimization',
    ],
    ctaLabel: 'Request Starter Quote',
  },
  {
    id: 'business',
    code: 'PACKAGE B',
    name: 'Business Website',
    audience: 'For established businesses',
    description:
      'A complete multi-page digital presence built to showcase your services, build local trust, and capture structured customer enquiries.',
    pricePlaceholder: siteConfig.pricing.businessPlaceholder,
    featured: true,
    features: [
      'Multi-page website',
      'Custom UI/UX design',
      'Home, About, Services, and Contact pages',
      'Enquiry forms',
      'Google Maps integration',
      'WhatsApp integration',
      'SEO fundamentals',
      'Performance optimization',
    ],
    ctaLabel: 'Request Business Quote',
  },
  {
    id: 'ecommerce',
    code: 'PACKAGE C',
    name: 'E-Commerce Website',
    audience: 'For businesses selling products online',
    description:
      'A streamlined online storefront engineered for smooth product discovery, cart management, and secure payment checkout.',
    pricePlaceholder: siteConfig.pricing.ecommercePlaceholder,
    features: [
      'Product catalogue',
      'Product detail pages',
      'Shopping cart',
      'Checkout',
      'Payment gateway integration',
      'Order management',
      'Responsive design',
      'SEO fundamentals',
    ],
    ctaLabel: 'Request E-Commerce Quote',
  },
];

export const demoShowcaseData: DemoShowcaseItem[] = [
  {
    id: 'dental',
    label: 'Dental Clinic',
    route: '/demos/dental',
    category: 'Healthcare & Clinics',
    title: 'Verve Dental Studio',
    summary:
      'A calm, clinical-grade web experience engineered to reassure patients, highlight specialist doctors, and turn searches into booked appointments.',
    highlights: [
      'Clean white & muted sage-blue palette',
      'Interactive treatment & doctor showcase',
      'Direct appointment booking CTA',
    ],
    palette: {
      bg: '#F4F8F7',
      accent: '#1E5F5B',
      surface: '#FFFFFF',
    },
    desktopImage:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
    desktopAlt: 'Minimalist modern dental clinic interior',
    mobileAlt: 'Dental specialist consultation room',
    previewDomain: 'verve-dental.demo',
    previewHeadline: 'Precision dentistry designed for comfort.',
    previewSubcopy:
      'Clear treatment plans, transparent consultations, and effortless online appointment requests.',
    previewCta: 'Book Appointment',
  },
  {
    id: 'restaurant',
    label: 'Restaurant & Cafe',
    route: '/demos/restaurant',
    category: 'Hospitality & Dining',
    title: 'Saffron & Ember',
    summary:
      'An atmospheric hospitality website pairing rich culinary photography with curated menus, opening hours, and instant WhatsApp table reservations.',
    highlights: [
      'Warm editorial palette & expressive type',
      'Scannable signature menu sections',
      'Table reservation & WhatsApp integration',
    ],
    palette: {
      bg: '#1A1614',
      accent: '#C4552D',
      surface: '#26201D',
    },
    desktopImage:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    desktopAlt: 'Warm ambient restaurant dining room',
    mobileAlt: 'Plated artisan dish in warm lighting',
    previewDomain: 'saffron-ember.demo',
    previewHeadline: 'Wood-fired flavours, crafted for unhurried evenings.',
    previewSubcopy:
      'Explore our seasonal tasting menu, private dining room, and reserve your table in seconds.',
    previewCta: 'Reserve a Table',
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    route: '/demos/real-estate',
    category: 'Property & Architecture',
    title: 'Aurelia Estates',
    summary:
      'An architectural property showcase featuring high-resolution listings, interactive location/type filters, and high-intent buyer enquiry flows.',
    highlights: [
      'Modern editorial property grid',
      'Interactive search & filter interface',
      'Property detail & viewing enquiry CTA',
    ],
    palette: {
      bg: '#F6F4EF',
      accent: '#18181B',
      surface: '#FFFFFF',
    },
    desktopImage:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
    mobileImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    desktopAlt: 'Contemporary luxury residential architecture',
    mobileAlt: 'Modern minimalist living room interior',
    previewDomain: 'aurelia-estates.demo',
    previewHeadline: 'Curated residences for modern living.',
    previewSubcopy:
      'Browse verified residential and commercial listings with private viewing scheduling.',
    previewCta: 'View Properties',
  },
];

export const processStepsData: ProcessStep[] = [
  {
    step: '01',
    title: 'DISCOVER',
    summary:
      'Understand your business, requirements, target audience, and commercial objectives before writing a single line of code.',
    deliverables: [
      'Business & audience discovery call',
      'Scope, page structure & feature alignment',
      'Transparent quotation & timeline',
    ],
  },
  {
    step: '02',
    title: 'DESIGN AND BUILD',
    summary:
      'Craft the custom visual direction, engineer the responsive website, and share a live staging preview for your feedback.',
    deliverables: [
      'Custom UI/UX tailored to your brand',
      'Mobile-first frontend & WhatsApp/form setup',
      'Interactive staging link for review',
    ],
  },
  {
    step: '03',
    title: 'LAUNCH AND GROW',
    summary:
      'Complete refinements, finalize deployment to your custom domain, and provide agreed post-launch support.',
    deliverables: [
      'Revisions & cross-device QA checks',
      'Production launch & SEO foundation setup',
      'Handover & agreed post-launch support',
    ],
  },
];

export const whyChooseUsData: WhyChooseUsItem[] = [
  {
    id: 'custom-design',
    title: 'Custom-Designed Websites',
    description:
      'Tailored visual systems built around your industry and customers—never cookie-cutter templates.',
    tag: 'Design',
  },
  {
    id: 'mobile-first',
    title: 'Mobile-First Development',
    description:
      'Engineered for seamless browsing and tapping on 360px phones up to large desktop displays.',
    tag: 'Responsive',
  },
  {
    id: 'fast-loading',
    title: 'Fast-Loading Pages',
    description:
      'Lightweight assets and clean frontend architecture built to feel snappy on mobile networks across India.',
    tag: 'Performance',
  },
  {
    id: 'seo-friendly',
    title: 'SEO-Friendly Foundations',
    description:
      'Semantic HTML, clean heading hierarchy, metadata, and structured markup ready for search engines.',
    tag: 'Visibility',
  },
  {
    id: 'pro-ui-ux',
    title: 'Professional UI/UX',
    description:
      'Intentional typography, clear visual hierarchy, and friction-free enquiry paths that guide visitors to act.',
    tag: 'Craft',
  },
  {
    id: 'transparent-comms',
    title: 'Transparent Communication',
    description:
      'Direct updates at every milestone—no technical jargon, hidden clauses, or radio silence.',
    tag: 'Clarity',
  },
  {
    id: 'clear-timelines',
    title: 'Clear Project Timelines',
    description:
      'Defined delivery schedules agreed upfront so you know exactly when your website goes live.',
    tag: 'Reliability',
  },
  {
    id: 'post-launch',
    title: 'Post-Launch Support',
    description:
      'Structured handover and agreed post-launch assistance to keep your site running smoothly.',
    tag: 'Support',
  },
];

export const faqItemsData: FaqItem[] = [
  {
    id: 'timeline',
    question: 'How long does website development take?',
    answer:
      'Timelines depend on the package and scope. A Starter Website typically takes 1–2 weeks once content is ready, a multi-page Business Website takes 2–4 weeks, and an E-Commerce Website takes 4–6 weeks depending on catalogue size and integrations.',
  },
  {
    id: 'cost',
    question: 'How much does a website cost?',
    answer:
      'Pricing depends on the number of pages, design complexity, custom features, and integrations you need. After a brief discovery discussion, we provide a clear, itemized quotation with no hidden costs.',
  },
  {
    id: 'mobile',
    question: 'Will my website work on mobile devices?',
    answer:
      'Yes. Every website we build is developed mobile-first and tested across smartphones, tablets, laptops, and large desktop monitors so layouts, buttons, and forms work cleanly on every screen.',
  },
  {
    id: 'domain',
    question: 'Do I need to purchase a domain?',
    answer:
      'Yes, your domain name (such as yourbusiness.com or yourbusiness.in) should be registered under your own ownership. If you do not have one yet, we can guide you step-by-step on purchasing and connecting it.',
  },
  {
    id: 'hosting',
    question: 'Who handles hosting?',
    answer:
      'We can deploy your website to reliable modern hosting platforms (such as Vercel or Netlify) under your account, or configure hosting according to your project requirements so you retain full ownership.',
  },
  {
    id: 'changes-after-launch',
    question: 'Can I request changes after launch?',
    answer:
      'Yes. Minor refinements agreed during launch are covered in the handover window, and any future feature additions or layout updates can be requested anytime as needed.',
  },
  {
    id: 'maintenance',
    question: 'Do you offer maintenance?',
    answer:
      'Yes. We offer optional ongoing maintenance and support for content updates, performance checks, and technical upkeep based on an agreed scope.',
  },
  {
    id: 'self-update',
    question: 'Can I update website content myself?',
    answer:
      'If you plan to update menus, listings, or products regularly, we can structure the site or connect a content/product management workflow tailored to what you need to edit.',
  },
  {
    id: 'seo',
    question: 'Do you provide SEO?',
    answer:
      'Every website includes technical SEO fundamentals—clean semantic HTML, fast page loads, proper heading structure, meta titles/descriptions, and social sharing tags—giving you a strong foundation to rank.',
  },
  {
    id: 'getting-started',
    question: 'What do I need to get started?',
    answer:
      'Simply share your business name, what services or products you offer, any reference websites you like, and your goals via the enquiry form or WhatsApp. We will take it from there.',
  },
];
