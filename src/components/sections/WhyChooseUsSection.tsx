import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CalendarCheck2,
  CheckCircle2,
  Globe,
  Layers,
  MessageSquareText,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import { whyChooseUsData } from '@/data/landing';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';

interface PillarConfig {
  id: 'design' | 'speed' | 'visibility' | 'ownership';
  label: string;
  shortLabel: string;
  itemIds: [string, string];
  graphicEyebrow: string;
  graphicCaption: string;
}

const PILLARS: PillarConfig[] = [
  {
    id: 'design',
    label: 'Design & UI/UX',
    shortLabel: 'Design',
    itemIds: ['custom-design', 'pro-ui-ux'],
    graphicEyebrow: 'Custom Brand System',
    graphicCaption:
      'Every layout is designed around your services and buyer journey—never a recycled template.',
  },
  {
    id: 'speed',
    label: 'Speed & Mobile',
    shortLabel: 'Speed',
    itemIds: ['fast-loading', 'mobile-first'],
    graphicEyebrow: 'Responsive Performance',
    graphicCaption:
      'Built to load quickly on 4G/5G mobile connections and scale cleanly from 360px phones to desktops.',
  },
  {
    id: 'visibility',
    label: 'SEO & Clarity',
    shortLabel: 'SEO & Clarity',
    itemIds: ['seo-friendly', 'transparent-comms'],
    graphicEyebrow: 'Search & Milestone Clarity',
    graphicCaption:
      'Clean semantic structure for Google search paired with plain-English updates at every stage.',
  },
  {
    id: 'ownership',
    label: 'Timelines & Ownership',
    shortLabel: 'Ownership',
    itemIds: ['clear-timelines', 'post-launch'],
    graphicEyebrow: 'Client-First Handover',
    graphicCaption:
      'Agreed launch dates, full control of your domain and files, plus 30 days of post-launch bug support.',
  },
];

const ITEM_ICONS: Record<string, typeof Palette> = {
  'custom-design': Palette,
  'pro-ui-ux': Sparkles,
  'fast-loading': Zap,
  'mobile-first': Smartphone,
  'seo-friendly': Search,
  'transparent-comms': MessageSquareText,
  'clear-timelines': CalendarCheck2,
  'post-launch': ShieldCheck,
};

function PillarGraphic({ pillarId }: { pillarId: PillarConfig['id'] }) {
  if (pillarId === 'design') {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between text-[11px] text-white/55">
            <span className="flex items-center gap-1.5 font-medium text-white/80">
              <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Tailored Layout Architecture
            </span>
            <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-medium text-accent">
              Custom UI
            </span>
          </div>

          <div className="mt-4 grid grid-cols-12 gap-3">
            <div className="col-span-7 space-y-2.5 rounded-lg bg-[#F7F6F2] p-3.5 text-ink">
              <div className="h-2 w-14 rounded-full bg-accent/80" />
              <div className="space-y-1.5">
                <div className="h-3 w-4/5 rounded bg-ink/85" />
                <div className="h-2 w-full rounded bg-ink/20" />
                <div className="h-2 w-2/3 rounded bg-ink/20" />
              </div>
              <div className="pt-1">
                <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold text-white">
                  Book Consultation
                </span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-3">
              <div className="space-y-2">
                <span className="block text-[10px] uppercase tracking-wider text-white/45">
                  Brand Palette
                </span>
                <div className="flex gap-1.5">
                  <span className="h-5 w-5 rounded-full bg-[#F7F6F2] ring-1 ring-white/20" />
                  <span className="h-5 w-5 rounded-full bg-accent" />
                  <span className="h-5 w-5 rounded-full bg-[#27272A] ring-1 ring-white/20" />
                </div>
              </div>
              <div className="pt-3 text-[11px] text-white/70">
                Clear hierarchy &amp; guided enquiry flow
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (pillarId === 'speed') {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between text-[11px] text-white/60">
            <span>Viewport Coverage</span>
            <span className="font-medium text-emerald-400">360px → 1440px+</span>
          </div>
          <div className="mt-4 flex items-end gap-3">
            <div className="flex w-20 flex-col items-center rounded-lg border border-white/15 bg-black/40 p-2.5">
              <Smartphone className="h-5 w-5 text-accent" aria-hidden="true" />
              <span className="mt-1.5 text-[10px] font-semibold text-white">360px</span>
              <span className="text-[9px] text-white/50">Mobile</span>
            </div>
            <div className="flex-1 space-y-2.5 rounded-lg border border-white/10 bg-black/30 p-3">
              <div>
                <div className="flex justify-between text-[11px] text-white/75">
                  <span>Asset Footprint</span>
                  <span className="text-emerald-400">Lightweight</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '92%' }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="h-full rounded-full bg-emerald-400"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-white/75">
                  <span>Tap-Target &amp; Scroll Polish</span>
                  <span className="text-accent">60 FPS</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '96%' }}
                    transition={{ duration: 0.7, ease: 'easeOut', delay: 0.08 }}
                    className="h-full rounded-full bg-accent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (pillarId === 'visibility') {
    return (
      <div className="space-y-3.5">
        <div className="rounded-xl border border-white/10 bg-white p-4 text-ink">
          <div className="flex items-center gap-2 text-[11px] text-ink-muted">
            <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>yourbusiness.in</span>
          </div>
          <p className="mt-1.5 font-display text-sm font-bold text-[#1A0DAB]">
            Your Business — Trusted Local Service &amp; Online Booking
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
            Semantic HTML, clean metadata, and structured headings so customers find you clearly on Google.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {['01 Discovery', '02 Staging Link', '03 Live Launch'].map((step, idx) => (
            <div
              key={step}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-center"
            >
              <span className="block text-[10px] font-semibold text-accent">
                Milestone {idx + 1}
              </span>
              <span className="mt-0.5 block text-[11px] font-medium text-white/85">
                {step.slice(3)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-white">
            100% Client-Owned Handover
          </span>
          <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-400">
            30-Day Warranty
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {[
            'Domain in Your Name',
            'Full Website Files',
            'All Login Credentials',
            '30-Day Bug-Fix Support',
          ].map((point) => (
            <div
              key={point}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-[11px] text-white/85"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function WhyChooseUsSection() {
  const [activePillarId, setActivePillarId] = useState<PillarConfig['id']>('design');
  const prefersReducedMotion = useReducedMotion();

  const activePillar =
    PILLARS.find((pillar) => pillar.id === activePillarId) ?? PILLARS[0];

  const activeItems = activePillar.itemIds
    .map((id) => whyChooseUsData.find((item) => item.id === id))
    .filter((item): item is (typeof whyChooseUsData)[number] => Boolean(item));

  return (
    <section
      id="why-us"
      className="border-y border-border-subtle bg-canvas-secondary/50 py-16 sm:py-22 lg:py-24"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="WHY MAZE STUDIO"
              headline="Your Business Is Unique. Your Website Should Be Too."
              description="We focus on clean engineering, thoughtful design, and reliable execution—without inflated promises or recycled templates."
            />

            {/* Interactive 4-Pillar Segmented Switcher */}
            <div
              role="tablist"
              aria-label="Why Maze Studio pillars"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-border-subtle bg-canvas-elevated p-1.5 shadow-subtle lg:shrink-0"
            >
              {PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={cn(
                      'relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-[13px]',
                      isActive ? 'text-white' : 'text-ink-secondary hover:text-ink'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="whyUsActiveTab"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 360, damping: 30 }
                        }
                        className="absolute inset-0 rounded-xl bg-ink"
                      />
                    )}
                    <span className="relative z-10">{pillar.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Interactive Stage: Paired Explanations + Live Visual Graphic */}
        <div
          role="tabpanel"
          aria-label={activePillar.label}
          className="mt-10 overflow-hidden rounded-3xl border border-border-subtle bg-canvas-elevated shadow-subtle"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-stretch lg:grid-cols-12"
            >
              {/* Left: 2 Paired Feature Cards */}
              <div className="grid divide-y divide-border-subtle sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:col-span-7 lg:grid-cols-1 lg:divide-x-0 lg:divide-y">
                {activeItems.map((item) => {
                  const Icon = ITEM_ICONS[item.id] ?? Sparkles;
                  return (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between p-6 sm:p-8"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-canvas-secondary text-accent">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-border-subtle bg-canvas px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
                          {item.tag}
                        </span>
                      </div>

                      <div className="mt-5">
                        <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Right: Animated Obsidian Graphic Stage */}
              <div className="flex flex-col justify-between bg-canvas-dark p-6 text-ink-inverse sm:p-8 lg:col-span-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                    {activePillar.graphicEyebrow}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {activePillar.graphicCaption}
                  </p>
                </div>

                <div className="mt-6">
                  <PillarGraphic pillarId={activePillar.id} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
