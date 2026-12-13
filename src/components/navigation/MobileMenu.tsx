import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { navigationItems, primaryNavCta } from '@/data/navigation';
import { siteConfig, getWhatsAppUrl } from '@/config/siteConfig';
import { Button } from '@/components/common/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export function MobileMenu({ isOpen, onClose, onNavigate }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (href: string) => {
    onClose();
    onNavigate(href);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col bg-canvas-dark text-ink-inverse lg:hidden"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-border-dark px-5 py-4 sm:px-8">
            <span className="font-display text-lg font-bold tracking-tight">
              {siteConfig.agency.name}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-dark text-ink-inverse transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-1 flex-col justify-center px-5 py-8 sm:px-8" aria-label="Mobile menu">
            <ul className="space-y-4">
              {navigationItems.map((item, idx) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.05 + idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className="group flex items-baseline justify-between border-b border-border-dark/60 py-3 font-display text-2xl font-semibold tracking-tight text-ink-inverse transition-colors hover:text-accent sm:text-3xl"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-ink-muted">
                      0{idx + 1}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3">
              <Button
                variant="accent"
                size="lg"
                href={primaryNavCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(primaryNavCta.href);
                }}
                className="w-full justify-between"
              >
                <span>{primaryNavCta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-between rounded-full border border-border-dark px-6 py-3.5 text-sm font-medium text-ink-inverse transition-colors hover:bg-white/5"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </nav>

          {/* Footer Meta */}
          <div className="border-t border-border-dark px-5 py-5 text-xs text-ink-muted sm:px-8">
            <p>{siteConfig.contact.email}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
