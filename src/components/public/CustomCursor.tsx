import { useEffect, useRef, useState } from 'react';
import { useIsFinePointer, usePrefersReducedMotion } from '../../lib/utils';

export function CustomCursor() {
  const isFine = useIsFinePointer();
  const reduced = usePrefersReducedMotion();
  const active = isFine && !reduced;

  const cursorRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100, tx: -100, ty: -100 });
  const [label, setLabel] = useState<string | null>(null);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) return;

    document.documentElement.classList.add('custom-cursor-active');
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest('[data-cursor-label]') as HTMLElement | null;
      if (labelEl) {
        const nextLabel = labelEl.getAttribute('data-cursor-label');
        setLabel(nextLabel || null);
      } else {
        setLabel(null);
      }

      const isLink = Boolean(target.closest('a, button, [role="button"]'));
      setHoverInteractive(isLink);
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      pos.current.x += (pos.current.tx - pos.current.x) * 0.22;
      pos.current.y += (pos.current.ty - pos.current.y) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      raf = window.requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = window.requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(raf);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="no-theme-transition pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center rounded-full"
      style={{
        opacity: visible ? 1 : 0,
        width: label ? 58 : hoverInteractive ? 34 : 14,
        height: label ? 58 : hoverInteractive ? 34 : 14,
        backgroundColor: label
          ? 'var(--teal)'
          : hoverInteractive
            ? 'var(--teal-soft)'
            : 'var(--teal)',
        border: hoverInteractive && !label ? '1.5px solid var(--teal)' : 'none',
        transition:
          'width 180ms cubic-bezier(0.22,1,0.36,1), height 180ms cubic-bezier(0.22,1,0.36,1), opacity 160ms ease, background-color 180ms ease',
      }}
    >
      {label ? (
        <span className="font-pixel text-xs font-semibold text-[var(--on-teal)] lowercase">
          {label}
        </span>
      ) : null}
    </div>
  );
}
