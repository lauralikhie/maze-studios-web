import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Search, ShieldCheck, MessageSquare } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import { valuePropositionData } from '@/data/landing';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function ValuePropositionSection() {
  const rowsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !rowsRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.vp-row-item');
      items.forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 28,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, rowsRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="value-proposition"
      className="border-t border-border-subtle bg-canvas-secondary/60 py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionHeader
                  eyebrow={valuePropositionData.eyebrow}
                  headline={valuePropositionData.headline}
                  description={valuePropositionData.intro}
                />
              </Reveal>

              {/* Visual Storytelling: Search-to-Enquiry Flow Frame */}
              <Reveal delay={0.12}>
                <div className="mt-8 rounded-2xl border border-border-subtle bg-canvas-elevated p-5 shadow-subtle">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    How customers evaluate your business
                  </p>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-canvas px-3.5 py-2.5 transition-transform duration-300 hover:translate-x-1">
                      <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span className="text-xs font-medium text-ink">
                        1. Searches for your service nearby
                      </span>
                    </div>
                    <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-canvas px-3.5 py-2.5 transition-transform duration-300 hover:translate-x-1">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      <span className="text-xs font-medium text-ink">
                        2. Evaluates credibility in seconds
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-ink px-3.5 py-2.5 text-ink-inverse transition-transform duration-300 hover:translate-x-1">
                      <div className="flex items-center gap-3">
                        <MessageSquare className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span className="text-xs font-medium">
                          3. Sends a WhatsApp or form enquiry
                        </span>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-white/70" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Editorial Numbered Rows with GSAP ScrollTrigger */}
          <div ref={rowsRef} className="lg:col-span-7">
            <div className="divide-y divide-border-strong border-y border-border-strong">
              {valuePropositionData.benefits.map((benefit) => (
                <article
                  key={benefit.number}
                  className="vp-row-item group py-8 transition-colors sm:py-10"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8">
                    <span className="font-mono text-sm font-medium text-accent transition-transform duration-300 group-hover:translate-x-1">
                      {benefit.number}
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                          {benefit.title}
                        </h3>
                        <span className="rounded-full border border-border-subtle bg-canvas-elevated px-3 py-1 font-mono text-[11px] text-ink-secondary">
                          {benefit.outcome}
                        </span>
                      </div>
                      <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-secondary">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
