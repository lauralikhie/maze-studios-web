import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Globe, Smartphone, Sparkles } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Button } from '@/components/common/Button';
import { MagneticButton } from '@/components/common/MagneticButton';
import { WordReveal } from '@/components/animations/WordReveal';
import { heroContent } from '@/data/hero';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const desktopLayerRef = useRef<HTMLDivElement>(null);
  const mobileLayerRef = useRef<HTMLDivElement>(null);
  const floatingPillRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgLayerRef.current) {
        gsap.to(bgLayerRef.current, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (desktopLayerRef.current) {
        gsap.to(desktopLayerRef.current, {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (mobileLayerRef.current) {
        gsap.to(mobileLayerRef.current, {
          y: -68,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (floatingPillRef.current) {
        gsap.to(floatingPillRef.current, {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const scrollToSection = (href: string) => {
    const target = document.getElementById(href.replace('#', ''));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:min-h-[92vh] lg:pt-36 lg:pb-28"
    >
      {/* Subtle Architectural Parallax Grid & Depth Plane */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="bg-architectural-grid absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_55%,transparent_100%)]" />
        {/* Abstract 3D-inspired architectural ring */}
        <div className="absolute -right-32 top-16 h-[520px] w-[520px] rounded-full border border-ink/[0.06] lg:right-[6%] lg:top-20" />
        <div className="absolute -right-20 top-28 h-[420px] w-[420px] rounded-full border border-dashed border-accent/20 lg:right-[9%] lg:top-32" />
      </div>

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Typography & Conversion CTAs */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-canvas-elevated px-3.5 py-1.5 shadow-subtle"
            >
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary">
                {heroContent.eyebrow}
              </span>
            </motion.div>

            <WordReveal
              text={heroContent.headline}
              as="h1"
              className="font-display text-[2.35rem] font-extrabold leading-[1.06] tracking-tightest text-ink sm:text-5xl lg:text-[3.55rem] xl:text-[3.9rem]"
            />

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.38,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg"
            >
              {heroContent.supportingText}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.48,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <MagneticButton>
                <Button
                  variant="accent"
                  size="lg"
                  href={heroContent.primaryCta.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(heroContent.primaryCta.href);
                  }}
                >
                  <span>{heroContent.primaryCta.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </MagneticButton>

              <Button
                variant="secondary"
                size="lg"
                href={heroContent.secondaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(heroContent.secondaryCta.href);
                }}
              >
                <span>{heroContent.secondaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </motion.div>

            {/* Target Industries Strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.62 }}
              className="mt-10 border-t border-border-subtle pt-6"
            >
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Built for growth-focused businesses
              </p>
              <div className="flex flex-wrap gap-2">
                {heroContent.industries.map((industry) => (
                  <span
                    key={industry}
                    className="rounded-md border border-border-subtle bg-canvas-elevated/80 px-2.5 py-1 text-xs font-medium text-ink-secondary"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Layered Interactive Device Composition */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[580px] pt-4 pb-10 sm:pb-14 lg:pt-0">
              {/* Background Secondary Preview Card (Depth Layer) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 24, y: -12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -top-3 right-2 hidden w-[72%] rounded-2xl border border-border-subtle bg-canvas-secondary p-4 shadow-subtle sm:block"
                aria-hidden="true"
              >
                <div className="flex items-center justify-between border-b border-border-subtle pb-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Concept Preview · Hospitality
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-600/70" />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  <div className="col-span-2 space-y-1.5">
                    <div className="h-2.5 w-3/4 rounded bg-ink/15" />
                    <div className="h-2 w-1/2 rounded bg-ink/10" />
                  </div>
                  <div className="h-8 rounded-lg bg-accent/15" />
                </div>
              </motion.div>

              {/* Primary Desktop Browser Mockup */}
              <div ref={desktopLayerRef} className="relative z-10">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden rounded-2xl border border-border-strong bg-canvas-elevated shadow-device"
                >
                  {/* Browser Chrome */}
                  <div className="flex items-center justify-between border-b border-border-subtle bg-canvas-secondary/70 px-4 py-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
                    </div>
                    <div className="flex items-center gap-1.5 rounded-md border border-border-subtle bg-canvas-elevated px-3 py-1 text-[11px] text-ink-muted">
                      <Globe className="h-3 w-3 text-accent" aria-hidden="true" />
                      <span className="font-mono">verve-dental.demo</span>
                    </div>
                    <div className="w-10" aria-hidden="true" />
                  </div>

                  {/* Editorial Concept Inside Desktop Frame */}
                  <div className="bg-canvas-elevated p-5 sm:p-7">
                    <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                      <span className="font-display text-sm font-bold tracking-tight text-ink">
                        Verve Dental Studio
                      </span>
                      <div className="flex items-center gap-3 text-[11px] font-medium text-ink-secondary">
                        <span className="hidden sm:inline">Treatments</span>
                        <span className="hidden sm:inline">Specialists</span>
                        <span className="rounded-full bg-ink px-3 py-1 text-ink-inverse">
                          Book Visit
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 grid items-center gap-5 sm:grid-cols-12">
                      <div className="sm:col-span-7">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-700">
                          Modern Patient Care
                        </span>
                        <h2 className="mt-2 font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
                          Precision dentistry designed for comfort.
                        </h2>
                        <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                          Clear treatment plans, transparent consultations, and instant online scheduling.
                        </p>
                        <div className="mt-4 flex items-center gap-2">
                          <span className="inline-flex items-center rounded-full bg-emerald-800 px-3.5 py-1.5 text-[11px] font-medium text-white">
                            Schedule Consultation
                          </span>
                        </div>
                      </div>

                      {/* Architectural Image Surface */}
                      <div className="sm:col-span-5">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-stone-200">
                          <img
                            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=640&q=80"
                            alt="Modern minimalist dental clinic interior preview"
                            className="h-full w-full object-cover"
                            loading="eager"
                            decoding="async"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Overlapping Mobile Phone Mockup */}
              <div
                ref={mobileLayerRef}
                className="relative z-20 -mt-12 ml-auto mr-2 w-[210px] sm:absolute sm:-bottom-6 sm:right-4 sm:mt-0 sm:w-[228px]"
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden rounded-[26px] border-[5px] border-ink bg-canvas-dark p-3 text-ink-inverse shadow-device"
                >
                  {/* Dynamic Island Notch */}
                  <div
                    className="mx-auto mb-3 h-3.5 w-16 rounded-full bg-white/10"
                    aria-hidden="true"
                  />

                  <div className="rounded-xl bg-white/[0.06] p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-amber-300/90">
                        Table &amp; Menu
                      </span>
                      <Smartphone className="h-3 w-3 text-white/60" aria-hidden="true" />
                    </div>
                    <p className="mt-1.5 font-display text-sm font-semibold leading-snug">
                      Saffron &amp; Ember
                    </p>
                    <div className="mt-2.5 aspect-[16/10] overflow-hidden rounded-lg bg-stone-800">
                      <img
                        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=480&q=80"
                        alt="Warm modern restaurant dining room mobile preview"
                        className="h-full w-full object-cover"
                        loading="eager"
                            decoding="async"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between rounded-lg bg-accent px-2.5 py-1.5 text-[10px] font-semibold text-white">
                      <span>Reserve a Table</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Subtle Floating Architectural UI Pill */}
              <div
                ref={floatingPillRef}
                className="relative z-20 mt-4 inline-flex sm:absolute sm:-left-6 sm:bottom-10 sm:mt-0"
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-3 rounded-xl border border-border-subtle bg-canvas-elevated/95 px-4 py-3 shadow-elevated backdrop-blur-md"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-subtle text-accent">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-xs font-bold text-ink">
                      Conversion-First Architecture
                    </p>
                    <p className="text-[11px] text-ink-secondary">
                      Mobile-first · Fast · Enquiry-ready
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
