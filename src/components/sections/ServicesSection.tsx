import { ArrowUpRight, Check } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGrid';
import { servicePackagesData } from '@/data/landing';
import { cn } from '@/utils/cn';
import type { ServicePackage } from '@/types/landing';

interface ServicesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export function ServicesSection({ onSelectPackage }: ServicesSectionProps) {
  const handlePackageCta = (pkg: ServicePackage) => {
    onSelectPackage(pkg.name);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="SERVICES & PACKAGES"
              headline="Everything Your Business Needs to Grow Online."
              description="Structured website packages built around your business stage—from a focused launch page to a full online storefront."
            />
            <p className="max-w-xs text-sm text-ink-secondary">
              Indicative pricing shown below. Final quotations are tailored to your exact scope and requirements.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-7">
          {servicePackagesData.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);

            return (
              <StaggerItem key={pkg.id} className="flex">
                <article
                  className={cn(
                    'flex w-full flex-col justify-between rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8',
                    isFeatured
                      ? 'border-ink bg-canvas-dark text-ink-inverse shadow-elevated'
                      : 'border-border-subtle bg-canvas-elevated text-ink shadow-subtle hover:border-border-strong'
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'font-mono text-[11px] font-medium uppercase tracking-[0.14em]',
                          isFeatured ? 'text-accent' : 'text-ink-muted'
                        )}
                      >
                        {pkg.code}
                      </span>
                      {isFeatured && (
                        <span className="rounded-full bg-accent/20 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">
                      {pkg.name}
                    </h3>
                    <p
                      className={cn(
                        'mt-1 text-xs font-medium',
                        isFeatured ? 'text-white/65' : 'text-ink-muted'
                      )}
                    >
                      {pkg.audience}
                    </p>

                    <div
                      className={cn(
                        'my-6 border-y py-5',
                        isFeatured ? 'border-border-dark' : 'border-border-subtle'
                      )}
                    >
                      <span
                        className={cn(
                          'block font-mono text-[10px] uppercase tracking-widest',
                          isFeatured ? 'text-white/50' : 'text-ink-muted'
                        )}
                      >
                        Starting From
                      </span>
                      <p className="mt-1 font-display text-3xl font-bold tracking-tight">
                        {pkg.pricePlaceholder}
                      </p>
                    </div>

                    <p
                      className={cn(
                        'text-sm leading-relaxed',
                        isFeatured ? 'text-white/75' : 'text-ink-secondary'
                      )}
                    >
                      {pkg.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span
                            className={cn(
                              isFeatured ? 'text-white/85' : 'text-ink-secondary'
                            )}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <Button
                      type="button"
                      variant={isFeatured ? 'accent' : 'primary'}
                      size="md"
                      onClick={() => handlePackageCta(pkg)}
                      className="w-full justify-between"
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
