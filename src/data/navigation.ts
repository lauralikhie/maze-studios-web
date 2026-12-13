import type { NavItem } from '@/types/site';

export const navigationItems: NavItem[] = [
  { label: 'Home', href: '#home', isSection: true },
  { label: 'Services', href: '#services', isSection: true },
  { label: 'Our Work', href: '#our-work', isSection: true },
  { label: 'Process', href: '#process', isSection: true },
  { label: 'Contact', href: '#contact', isSection: true },
];

export const primaryNavCta: NavItem = {
  label: 'Get a Free Quote',
  href: '#contact',
  isSection: true,
};
