import { Mail, MessageCircle, Phone } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { siteConfig, getWhatsAppUrl } from '@/config/siteConfig';

interface ContactSectionProps {
  selectedPackage: string;
}

export function ContactSection({ selectedPackage }: ContactSectionProps) {
  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                eyebrow="START YOUR PROJECT"
                headline="Let's Build Something for Your Business."
                description="Tell us about your business and what you're looking to achieve. We'll get back to you with ideas and a quotation."
              />

              <div className="mt-8 space-y-4 border-t border-border-subtle pt-8">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-border-subtle bg-canvas-elevated p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1F7A4C]/10 text-[#1F7A4C]">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">Chat on WhatsApp</p>
                      <p className="text-xs text-ink-secondary">
                        Fastest way to discuss your website idea
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-medium text-accent">
                    Message →
                  </span>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-border-subtle bg-canvas-elevated p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-canvas-secondary text-ink">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-ink-muted">Email</p>
                    <p className="text-sm font-medium text-ink">{siteConfig.contact.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-border-subtle bg-canvas-elevated p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-canvas-secondary text-ink">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-ink-muted">Phone</p>
                    <p className="text-sm font-medium text-ink">{siteConfig.contact.phone}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <EnquiryForm selectedPackage={selectedPackage} />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
