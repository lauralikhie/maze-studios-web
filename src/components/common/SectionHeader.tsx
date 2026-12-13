import { cn } from '@/utils/cn';

interface SectionHeaderProps {
  eyebrow: string;
  headline: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  headline,
  description,
  align = 'left',
  theme = 'light',
  className,
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl',
        className
      )}
    >
      <p
        className={cn(
          'font-mono text-[11px] font-medium uppercase tracking-[0.16em]',
          isDark ? 'text-accent' : 'text-accent'
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          'mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tightest sm:text-4xl lg:text-[2.85rem]',
          isDark ? 'text-ink-inverse' : 'text-ink'
        )}
      >
        {headline}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            isDark ? 'text-white/70' : 'text-ink-secondary'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
