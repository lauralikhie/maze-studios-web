import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/animations/Reveal';
import { servicePackagesData } from '@/data/landing';
import { getWhatsAppUrl } from '@/config/siteConfig';

interface PricingSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const handleEnquiry = (packageName: string) => {
    onSelectPackage(packageName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="pricing" className="py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="TRANSPARENT PRICING"
            headline="Clear Starting Points. Custom Quotations."
            description="Every business has different requirements. Use our three core packages as a starting benchmark—final quotations depend on page count, custom functionality, and integrations."
          />
        </Reveal>

        {/* Clean Pricing Comparison Strip */}
        <Reveal delay={0.08}>
          <div className="mt-12 divide-y divide-border-subtle overflow-hidden rounded-2xl border border-border-subtle bg-canvas-elevated shadow-subtle">
            {servicePackagesData.map((pkg) => (
              <div
                key={pkg.id}
                className="grid items-center gap-6 p-6 transition-colors duration-200 hover:bg-canvas/60 sm:p-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    {pkg.code}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-ink">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">{pkg.audience}</p>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {pkg.features.slice(0, 4).join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-4 lg:justify-end">
                  <div className="lg:text-right">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      Indicative
                    </span>
                    <span className="font-display text-2xl font-bold text-ink">
                      {pkg.pricePlaceholder}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant={pkg.featured ? 'accent' : 'secondary'}
                    size="sm"
                    onClick={() => handleEnquiry(pkg.name)}
                  >
                    <span>Get Quote</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Custom Project Callout */}
        <Reveal delay={0.14}>
          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border-strong bg-canvas-secondary/70 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <h3 className="font-display text-lg font-bold text-ink">
                Need something custom or not sure which package fits?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                Tell us what your business needs—whether it&apos;s an appointment workflow, custom catalogue, or redesigning an outdated site—and we&apos;ll prepare an honest, itemized quote.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={() => handleEnquiry('Custom / Not Sure')}
              >
                <span>Request Custom Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="secondary"
                size="md"
                href={getWhatsAppUrl(
                  "Hi Maze Studio, I'd like to discuss a custom website quotation for my business."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4 text-[#1F7A4C]" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
