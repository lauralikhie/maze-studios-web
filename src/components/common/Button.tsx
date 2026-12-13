import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'accent';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type AsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = AsButton | AsAnchor;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-ink text-ink-inverse hover:bg-ink/90 border border-transparent shadow-subtle',
  accent:
    'bg-accent text-white hover:bg-accent-hover border border-transparent shadow-subtle',
  secondary:
    'bg-canvas-elevated text-ink border border-border-strong hover:border-ink hover:bg-canvas-secondary/60',
  ghost:
    'bg-transparent text-ink hover:bg-ink/5 border border-transparent',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs font-medium tracking-wide',
  md: 'px-6 py-3 text-sm font-medium',
  lg: 'px-7 py-3.5 text-sm sm:text-base font-medium',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2.5 rounded-full transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.98]',
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
