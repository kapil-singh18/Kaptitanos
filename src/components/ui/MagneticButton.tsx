import { motion, useMotionValue, useSpring } from 'framer-motion';
import { type ReactNode, useRef } from 'react';
import { cn, useIsFinePointer, usePrefersReducedMotion } from '../../lib/utils';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  cursorLabel?: string;
}

export function MagneticButton({
  children,
  className,
  strength = 0.24,
  cursorLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isFine = useIsFinePointer();
  const reduced = usePrefersReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 20, mass: 0.4 });

  const active = isFine && !reduced;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const maxOffset = 8;
    x.set(Math.max(-maxOffset, Math.min(maxOffset, dx * strength)));
    y.set(Math.max(-maxOffset, Math.min(maxOffset, dy * strength)));
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor-label={cursorLabel}
      style={active ? { x: springX, y: springY } : undefined}
      className={cn('no-theme-transition inline-flex', className)}
    >
      {children}
    </motion.div>
  );
}
