import { useRef, type ReactNode, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

const SPRING_CONFIG = { stiffness: 260, damping: 20, mass: 0.4 };

export function MagneticButton({
  children,
  className,
  strength = 0.22,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<{ centerX: number; centerY: number } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  const handleMouseEnter = () => {
    if (prefersReducedMotion || !ref.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    rectRef.current = {
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
    };
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !rectRef.current) return;
    rawX.set((event.clientX - rectRef.current.centerX) * strength);
    rawY.set((event.clientY - rectRef.current.centerY) * strength);
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    rawX.set(0);
    rawY.set(0);
  };

  if (prefersReducedMotion) {
    return <div className={cn('inline-block', className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={cn('inline-block will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}
