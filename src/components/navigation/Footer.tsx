import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { siteConfig, getWhatsAppUrl } from '@/config/siteConfig';
import { navigationItems } from '@/data/navigation';
import { servicePackagesData } from '@/data/landing';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-border-dark bg-canvas-dark text-ink-inverse">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Agency Branding */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-ink"
                aria-hidden="true"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.5 13.5V2.5H5.5L8 7.5L10.5 2.5H13.5V13.5H11V6.8L8.8 11H7.2L5 6.8V13.5H2.5Z"
                    fill="currentColor"
                  />
                  <rect x="7" y="12" width="2" height="2" rx="0.5" fill="#C4552D" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold tracking-tight">
                {siteConfig.agency.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              {siteConfig.agency.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-dark px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/40 hover:bg-white/5"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-dark px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-dark px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicePackagesData.map((pkg) => (
                <li key={pkg.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#services');
                    }}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {pkg.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <span className="block text-xs text-white/45">Email</span>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <span className="block text-xs text-white/45">Phone</span>
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li>
                <span className="block text-xs text-white/45">WhatsApp</span>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent transition-colors hover:text-accent/80"
                >
                  <span>Start a conversation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border-dark pt-8 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.agency.name}. All rights reserved.
          </p>
          <p>Designed &amp; engineered for growing businesses.</p>
        </div>
      </Container>
    </footer>
  );
}
