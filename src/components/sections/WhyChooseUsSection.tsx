import { Container } from '@/components/common/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGrid';
import { whyChooseUsData } from '@/data/landing';

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="border-y border-border-subtle bg-canvas-secondary/50 py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeader
                eyebrow="WHY MAZE STUDIO"
                headline="Your Business Is Unique. Your Website Should Be Too."
                description="We focus on clean engineering, thoughtful design, and reliable execution—without inflated promises or recycled templates."
              />
            </Reveal>
          </div>

          {/* Editorial 2-Column Spec Grid */}
          <div className="lg:col-span-8">
            <StaggerGroup
              staggerDelay={0.05}
              className="grid gap-px overflow-hidden rounded-2xl border border-border-subtle bg-border-subtle sm:grid-cols-2"
            >
              {whyChooseUsData.map((item, idx) => (
                <StaggerItem key={item.id} className="flex">
                  <article className="flex w-full flex-col justify-between bg-canvas-elevated p-6 transition-colors duration-200 hover:bg-canvas sm:p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-ink-muted">
                        0{idx + 1}
                      </span>
                      <span className="rounded-full border border-border-subtle bg-canvas px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                        {item.tag}
                      </span>
                    </div>
                    <div className="mt-5">
                      <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </Container>
    </section>
  );
}
