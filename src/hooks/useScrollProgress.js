import { useEffect, useState } from 'react';

/**
 * Updates CSS custom properties for GPU-composited scroll progress and
 * subtle parallax without forcing React re-renders on every pixel.
 */
export function useScrollProgress() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const update = () => {
      rafId = 0;
      const y = window.scrollY || window.pageYOffset || 0;
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, y / max));

      root.style.setProperty('--scroll-progress', progress.toFixed(4));
      if (!reducedMotion) {
        const heroShift = Math.min(40, y * 0.045);
        root.style.setProperty('--hero-parallax', `${heroShift.toFixed(2)}px`);
      }

      setScrolled((prev) => {
        const next = y > 24;
        return prev === next ? prev : next;
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return scrolled;
}
