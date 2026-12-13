import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Globe, Smartphone, Zap } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Button } from '@/components/common/Button';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function CinematicShowcaseSection() {
  const triggerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const deviceRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !triggerRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: '+=150%',
          pin: stageRef.current,
          scrub: 0.9,
          anticipatePin: 1,
        },
      });

      // Phase 1: Dramatic headline & device scale-up unveil
      tl.fromTo(
        headingRef.current,
        { opacity: 0.35, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power2.out', force3D: true },
        0
      )
        .fromTo(
          deviceRef.current,
          { scale: 0.78, y: 90, opacity: 0.5 },
          { scale: 1, y: 0, opacity: 1, duration: 0.55, ease: 'power2.out', force3D: true },
          0.05
        )
        // Phase 2: Floating left & right architectural callout cards glide into frame
        .fromTo(
          leftCardRef.current,
          { x: -70, opacity: 0, y: 20 },
          { x: 0, opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', force3D: true },
          0.35
        )
        .fromTo(
          rightCardRef.current,
          { x: 70, opacity: 0, y: -20 },
          { x: 0, opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', force3D: true },
          0.42
        );
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={triggerRef}
      aria-label="Interactive design showcase"
      className="relative overflow-hidden bg-canvas-dark text-ink-inverse"
    >
      <div
        ref={stageRef}
        className="relative flex min-h-[82vh] flex-col justify-center py-20 lg:min-h-screen lg:py-24"
      >
        {/* GPU-friendly radial spotlight behind the centerpiece (avoids heavy CSS blur repaints) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(196, 85, 45, 0.16) 0%, rgba(196, 85, 45, 0) 70%)',
          }}
        />

        <Container className="relative z-10">
          {/* Centered Apple-style Headline Unveil */}
          <div ref={headingRef} className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              Engineered for First Impressions
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tightest text-white sm:text-5xl lg:text-[3.4rem]">
              Designed to Look Established. Built to Convert.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base lg:text-lg">
              Every scroll, headline, and contact button works together so visitors immediately trust your business and take action.
            </p>
          </div>

          {/* Centerpiece Expanding Studio Display Mockup */}
          <div className="relative mx-auto mt-10 max-w-4xl lg:mt-12">
            {/* Floating Left Callout */}
            <div
              ref={leftCardRef}
              className="mb-4 hidden rounded-2xl border border-white/15 bg-[#1B1B1F]/95 p-4 shadow-device backdrop-blur-md lg:absolute lg:-left-10 lg:top-14 lg:z-20 lg:mb-0 lg:block lg:w-60"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20 text-accent">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-white">
                    Fast Mobile Loads
                  </p>
                  <p className="text-[11px] text-white/60">
                    Optimized for 4G/5G across India
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Right Callout */}
            <div
              ref={rightCardRef}
              className="mb-4 hidden rounded-2xl border border-white/15 bg-[#1B1B1F]/95 p-4 shadow-device backdrop-blur-md lg:absolute lg:-right-10 lg:bottom-12 lg:z-20 lg:mb-0 lg:block lg:w-64"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-white">
                    Direct Enquiry Paths
                  </p>
                  <p className="text-[11px] text-white/60">
                    WhatsApp + validated lead forms
                  </p>
                </div>
              </div>
            </div>

            {/* Main Studio Display Browser Frame */}
            <div
              ref={deviceRef}
              className="overflow-hidden rounded-2xl border border-white/15 bg-[#18181B] shadow-device will-change-transform"
            >
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#1F1F23] px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <div className="flex items-center gap-1.5 rounded-md bg-black/30 px-3 py-1 text-[11px] text-white/65">
                  <Globe className="h-3 w-3 text-accent" aria-hidden="true" />
                  <span>yourbusiness.in</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-white/50">
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Responsive</span>
                </div>
              </div>

              {/* Showcase Canvas Inside Display */}
              <div className="grid items-center gap-8 bg-gradient-to-br from-[#F7F6F2] to-[#ECE8DF] p-6 text-ink sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <span className="inline-block rounded-full bg-ink/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Your Brand · Elevated
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
                    Turn first-time visitors into confident enquiries.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    Clean architecture, clear service positioning, and frictionless mobile booking—built specifically for your customers.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Button
                      type="button"
                      variant="accent"
                      size="md"
                      onClick={scrollToContact}
                    >
                      <span>Start Your Website</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-elevated">
                    <img
                      src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80"
                      alt="Modern architectural studio workspace showcase"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
