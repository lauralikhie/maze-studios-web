import { ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/animations/Reveal';
import { additionalChargesData, servicePackagesData } from '@/data/landing';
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
            headline="Agency-Grade Craft. Honest Starting Prices."
            description="Introductory one-time development pricing built for small and medium-sized businesses. Final quotations depend on exact page count, product volume, and custom functionality."
          />
        </Reveal>

        {/* Side-by-Side Pricing & Timeline Comparison Table */}
        <Reveal delay={0.08}>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-border-subtle bg-canvas-elevated shadow-subtle">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border-subtle bg-canvas-secondary/50 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="px-6 py-4">Package</th>
                  <th className="px-6 py-4">Timeline</th>
                  <th className="px-6 py-4">Included Scope</th>
                  <th className="px-6 py-4">Launch Price (Starting At)</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-sm">
                {servicePackagesData.map((pkg) => (
                  <tr
                    key={pkg.id}
                    className="transition-colors duration-200 hover:bg-canvas/70"
                  >
                    <td className="px-6 py-5">
                      <span className="font-display text-base font-bold text-ink">
                        {pkg.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-muted">
                        {pkg.audience}
                      </span>
                    </td>
                    <td className="px-6 py-5 font-medium text-ink-secondary">
                      {pkg.timeline}
                    </td>
                    <td className="px-6 py-5 text-ink-secondary">
                      {pkg.scopeSummary}
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-xl font-bold text-ink">
                          {pkg.pricePlaceholder}
                        </span>
                        {pkg.regularPrice && (
                          <span className="text-xs text-ink-muted line-through">
                            {pkg.regularPrice}
                          </span>
                        )}
                      </div>
                      <span className="block text-[11px] text-ink-muted">
                        One-time development
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <Button
                        type="button"
                        variant={pkg.featured ? 'accent' : 'secondary'}
                        size="sm"
                        onClick={() => handleEnquiry(pkg.name)}
                      >
                        <span>Get Quote</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Ownership Guarantee & Separate Costs Disclosure */}
        <Reveal delay={0.12}>
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-border-subtle bg-canvas-elevated p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-center gap-2.5 text-ink">
                <ShieldCheck className="h-5 w-5 text-accent" aria-hidden="true" />
                <h3 className="font-display text-base font-bold">
                  100% Ownership &amp; Launch Warranty
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>You own your domain, website files, and all account credentials.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>30-day post-launch bug-fix warranty included at no extra cost.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>GST, if applicable, is clearly stated on your final quotation.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-canvas-elevated p-6 sm:p-7 lg:col-span-7">
              <h3 className="font-display text-base font-bold text-ink">
                Separate &amp; Optional Add-On Charges
              </h3>
              <p className="mt-1 text-xs text-ink-secondary">
                Domain, hosting, and third-party subscriptions are billed separately so you never overpay for bundled markups.
              </p>
              <div className="mt-4 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
                {additionalChargesData.map((item) => (
                  <div
                    key={item.service}
                    className="flex items-center justify-between border-b border-border-subtle pb-2"
                  >
                    <span className="text-ink-secondary">{item.service}</span>
                    <span className="font-medium text-ink">{item.charge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Custom Project Callout */}
        <Reveal delay={0.16}>
          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border-strong bg-canvas-secondary/70 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <h3 className="font-display text-lg font-bold text-ink">
                Need more pages, 50+ products, or custom features?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                Tell us what your business needs and we&apos;ll prepare an honest, itemized quotation tailored to your exact scope.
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
                <span>Ask on WhatsApp</span>
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
