import { useEffect, useRef, type ReactNode } from 'react';

type Direction = 'left' | 'up';

// Moves its content with the scroll position: it slides in from the left (or rises)
// and settles in place as the section reaches the middle of the screen.
export default function Reveal({
  children,
  direction = 'left',
}: {
  children: ReactNode;
  direction?: Direction;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const update = () => {
      frame = 0;

      // Users who prefer less motion see the section in its final position
      if (reduceMotion) {
        el.style.opacity = '1';
        el.style.transform = 'none';
        return;
      }

      const viewport = window.innerHeight;
      const top = el.getBoundingClientRect().top;

      // Motion starts when the section's top reaches 95% of the screen
      // and finishes when it reaches 45%, which is roughly the middle
      const start = viewport * 0.95;
      const end = viewport * 0.45;
      const progress = Math.min(1, Math.max(0, (start - top) / (start - end)));

      // Ease-out so the movement slows as it settles
      const eased = 1 - Math.pow(1 - progress, 3);
      const remaining = 1 - eased;

      el.style.opacity = String(Math.max(0.2, eased));
      el.style.transform =
        direction === 'left'
          ? `translateX(${-remaining * 120}px)`
          : `translateY(${remaining * 80}px)`;
    };

    // Run the update at most once per frame while scrolling
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [direction]);

  return (
    <div ref={ref} style={{ willChange: 'transform, opacity' }}>
      {children}
    </div>
  );
}