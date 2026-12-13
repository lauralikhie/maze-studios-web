import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Globe, Monitor, Smartphone } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import { demoShowcaseData } from '@/data/landing';
import { cn } from '@/utils/cn';

export function PortfolioSection() {
  const [activeId, setActiveId] = useState<'dental' | 'restaurant' | 'real-estate'>(
    'dental'
  );
  const [deviceView, setDeviceView] = useState<'split' | 'desktop' | 'mobile'>('split');

  const activeDemo =
    demoShowcaseData.find((item) => item.id === activeId) ?? demoShowcaseData[0];

  return (
    <section
      id="our-work"
      className="bg-canvas-dark py-20 text-ink-inverse sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeader
              theme="dark"
              eyebrow="CONCEPT DEMONSTRATIONS · SAMPLE PROJECTS"
              headline="Don't Just Imagine It. Explore What We Can Build."
              description="These interactive concept websites are sample demonstrations built by Maze Studio to showcase the design quality, responsiveness, and conversion focus we bring to different industries."
            />

            {/* Device View Switcher */}
            <div
              className="inline-flex self-start rounded-full border border-border-dark bg-white/[0.04] p-1"
              role="group"
              aria-label="Preview layout mode"
            >
              {(
                [
                  { id: 'split', label: 'Desktop + Mobile' },
                  { id: 'desktop', label: 'Desktop', icon: Monitor },
                  { id: 'mobile', label: 'Mobile', icon: Smartphone },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setDeviceView(mode.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                    deviceView === mode.id
                      ? 'bg-white text-ink'
                      : 'text-white/70 hover:text-white'
                  )}
                >
                  <span>{mode.label}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Industry Demo Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2.5 border-b border-border-dark pb-6"
          role="tablist"
          aria-label="Concept website demonstrations"
        >
          {demoShowcaseData.map((demo, index) => {
            const isSelected = demo.id === activeId;
            return (
              <button
                key={demo.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(demo.id)}
                className={cn(
                  'inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-200',
                  isSelected
                    ? 'border-accent bg-accent text-white'
                    : 'border-border-dark bg-white/[0.03] text-white/75 hover:border-white/30 hover:text-white'
                )}
              >
                <span className="font-mono text-[11px] opacity-75">
                  0{index + 1}
                </span>
                <span>{demo.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Stage */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDemo.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left Info Column */}
              <div className="lg:col-span-4">
                <span className="inline-block rounded-md border border-border-dark bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-white/75">
                  Sample Concept · {activeDemo.category}
                </span>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
                  {activeDemo.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                  {activeDemo.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-border-dark pt-5 text-sm text-white/80">
                  {activeDemo.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    to={activeDemo.route}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-transform duration-200 hover:scale-[1.02] hover:bg-canvas"
                  >
                    <span>Explore Live Demo</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              {/* Right Layered Desktop & Mobile Preview Stage */}
              <div className="lg:col-span-8">
                <div className="group/stage relative rounded-2xl border border-border-dark bg-white/[0.03] p-4 sm:p-8">
                  {/* Desktop Browser Frame */}
                  {deviceView !== 'mobile' && (
                    <div
                      className={cn(
                        'overflow-hidden rounded-xl border border-white/15 bg-canvas-elevated text-ink shadow-device transition-transform duration-500 ease-out group-hover/stage:-translate-y-1',
                        deviceView === 'split' ? 'lg:mr-14' : 'mx-auto max-w-3xl'
                      )}
                    >
                      <div className="flex items-center justify-between border-b border-border-subtle bg-canvas-secondary px-4 py-2.5">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
                          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
                          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
                        </div>
                        <div className="flex items-center gap-1.5 rounded bg-canvas-elevated px-3 py-0.5 text-[11px] text-ink-muted">
                          <Globe className="h-3 w-3 text-accent" aria-hidden="true" />
                          <span className="font-mono">{activeDemo.previewDomain}</span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          Concept
                        </span>
                      </div>

                      <div
                        className="grid items-center gap-6 p-6 sm:grid-cols-12 sm:p-8"
                        style={{
                          backgroundColor: activeDemo.palette.bg,
                          color:
                            activeDemo.id === 'restaurant' ? '#F7F6F2' : '#111113',
                        }}
                      >
                        <div className="sm:col-span-6">
                          <span className="font-mono text-[10px] uppercase tracking-widest opacity-70">
                            {activeDemo.title}
                          </span>
                          <h4 className="mt-2 font-display text-xl font-bold leading-tight sm:text-2xl">
                            {activeDemo.previewHeadline}
                          </h4>
                          <p className="mt-2.5 text-xs leading-relaxed opacity-75 sm:text-sm">
                            {activeDemo.previewSubcopy}
                          </p>
                          <div className="mt-5">
                            <Link
                              to={activeDemo.route}
                              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                              style={{ backgroundColor: activeDemo.palette.accent }}
                            >
                              <span>{activeDemo.previewCta}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>

                        <div className="sm:col-span-6">
                          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-black/10">
                            <img
                              src={activeDemo.desktopImage}
                              alt={activeDemo.desktopAlt}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/stage:scale-[1.03]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Mobile Frame */}
                  {deviceView !== 'desktop' && (
                    <div
                      className={cn(
                        'overflow-hidden rounded-[26px] border-[5px] border-zinc-800 bg-canvas-dark p-3 text-white shadow-device transition-transform duration-500 ease-out group-hover/stage:translate-y-0.5',
                        deviceView === 'split'
                          ? 'mx-auto mt-6 w-[220px] lg:absolute lg:bottom-5 lg:right-5 lg:mt-0'
                          : 'mx-auto w-[250px]'
                      )}
                    >
                      <div
                        className="mx-auto mb-2.5 h-3 w-14 rounded-full bg-white/15"
                        aria-hidden="true"
                      />
                      <div className="overflow-hidden rounded-xl bg-white/[0.06]">
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={activeDemo.mobileImage}
                            alt={activeDemo.mobileAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/stage:scale-[1.04]"
                          />
                        </div>
                        <div className="p-3">
                          <p className="font-mono text-[9px] uppercase tracking-widest text-white/60">
                            {activeDemo.category}
                          </p>
                          <p className="mt-1 font-display text-sm font-semibold">
                            {activeDemo.title}
                          </p>
                          <Link
                            to={activeDemo.route}
                            className="mt-2.5 flex items-center justify-between rounded-lg bg-accent px-2.5 py-1.5 text-[10px] font-semibold text-white"
                          >
                            <span>{activeDemo.previewCta}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
