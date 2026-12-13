import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import { processStepsData } from '@/data/landing';
import { cn } from '@/utils/cn';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = processStepsData[activeIndex];

  return (
    <section id="process" className="py-20 sm:py-28 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="DEVELOPMENT PROCESS"
            headline="From Your Idea to a Website That Works."
            description="A clear, structured three-step workflow so you always know what is happening, what we need from you, and when your website goes live."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Interactive Step Selector */}
            <div className="lg:col-span-5">
              <div className="space-y-3" role="tablist" aria-label="Development process steps">
                {processStepsData.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        'w-full rounded-2xl border p-5 text-left transition-all duration-300',
                        isActive
                          ? 'border-ink bg-canvas-elevated shadow-subtle'
                          : 'border-border-subtle bg-transparent hover:border-border-strong hover:bg-canvas-elevated/50'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={cn(
                            'font-mono text-xs font-medium tracking-wider',
                            isActive ? 'text-accent' : 'text-ink-muted'
                          )}
                        >
                          STEP {item.step}
                        </span>
                        <span
                          className={cn(
                            'h-2 w-2 rounded-full transition-colors',
                            isActive ? 'bg-accent' : 'bg-border-strong'
                          )}
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-ink">
                        {item.title}
                      </h3>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animated Step Detail Stage */}
            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-canvas-secondary/70 p-7 sm:p-10">
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                    <span>PHASE {activeStep.step} OF 03</span>
                    <span>{Math.round(((activeIndex + 1) / 3) * 100)}%</span>
                  </div>
                  <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-border-subtle">
                    <motion.div
                      className="h-full bg-accent"
                      initial={false}
                      animate={{ width: `${((activeIndex + 1) / 3) * 100}%` }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.step}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="my-8"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                      Step {activeStep.step}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                      {activeStep.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
                      {activeStep.summary}
                    </p>

                    <div className="mt-8 border-t border-border-subtle pt-6">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                        What happens in this phase
                      </p>
                      <ul className="mt-4 space-y-3">
                        {activeStep.deliverables.map((deliv) => (
                          <li
                            key={deliv}
                            className="flex items-center gap-3 text-sm font-medium text-ink"
                          >
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-accent"
                              aria-hidden="true"
                            />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center justify-between border-t border-border-subtle pt-5 text-xs text-ink-muted">
                  <span>Click any step to preview the workflow</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={activeIndex === 0}
                      onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                      className="rounded-full border border-border-strong px-3 py-1 font-medium text-ink transition-colors hover:bg-canvas-elevated disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={activeIndex === processStepsData.length - 1}
                      onClick={() =>
                        setActiveIndex((i) =>
                          Math.min(processStepsData.length - 1, i + 1)
                        )
                      }
                      className="rounded-full border border-border-strong px-3 py-1 font-medium text-ink transition-colors hover:bg-canvas-elevated disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
