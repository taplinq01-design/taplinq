'use client';

import { useEffect } from 'react';

/**
 * One tiny observer for the whole page:
 *  - [data-reveal] elements fade/slide in when scrolled into view
 *  - [data-count] numbers count up once visible
 *  - adds .is-scrolled to <html> once the page is scrolled (for the nav)
 */
export function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const decimals = Number(el.dataset.decimals || 0);
      if (reduced || !Number.isFinite(target)) {
        el.textContent = target.toFixed(decimals);
        return;
      }
      const start = performance.now();
      const dur = 1200;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add('is-in');
          if (el.dataset.count !== undefined) countUp(el);
          io.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    document.querySelectorAll<HTMLElement>('[data-reveal],[data-count]').forEach((el) => io.observe(el));

    const onScroll = () => root.classList.toggle('is-scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
  return null;
}
