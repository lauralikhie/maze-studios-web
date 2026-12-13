import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Button } from '@/components/common/Button';
import { MagneticButton } from '@/components/common/MagneticButton';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { navigationItems, primaryNavCta } from '@/data/navigation';
import { siteConfig } from '@/config/siteConfig';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { cn } from '@/utils/cn';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isScrolled } = useScrollPosition(24);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigate = (href: string) => {
    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      if (location.pathname !== '/') {
        navigate(`/${href}`);
        return;
      }
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      navigate(href);
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-out',
          isScrolled
            ? 'border-b border-border-subtle bg-canvas/85 py-3.5 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-5'
        )}
      >
        <Container className="flex items-center justify-between gap-4">
          {/* Agency Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('#home');
            }}
            className="group inline-flex items-center gap-2.5 focus-visible:outline-none"
            aria-label={`${siteConfig.agency.name} home`}
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-ink-inverse transition-transform duration-300 group-hover:scale-105"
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
            <span className="font-display text-base font-bold tracking-tight text-ink sm:text-lg">
              {siteConfig.agency.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.href);
                }}
                className="relative rounded-full px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <MagneticButton>
                <Button
                  variant="primary"
                  size="sm"
                  href={primaryNavCta.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(primaryNavCta.href);
                  }}
                  className="px-4 py-2.5 text-xs font-semibold tracking-wide"
                >
                  <span>{primaryNavCta.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-canvas-elevated/80 text-ink transition-colors hover:border-ink lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
