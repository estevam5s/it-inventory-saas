'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';

type AnimTarget = 'fade-up' | 'stagger-rows' | 'stagger-cards' | 'bars' | 'kpi';

export function useDashboardAnim<T extends HTMLElement = HTMLDivElement>(
  target: AnimTarget = 'fade-up',
  selector = '[data-anim]'
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const root = ref.current;
    if (!root) return;

    const els = root.querySelectorAll<HTMLElement>(selector);
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          if (target === 'stagger-rows' || target === 'stagger-cards' || target === 'fade-up' || target === 'kpi') {
            anime({
              targets: els,
              opacity: [0, 1],
              translateY: target === 'stagger-rows' ? [12, 0] : [20, 0],
              translateX: target === 'stagger-rows' ? [-12, 0] : 0,
              duration: 700,
              delay: anime.stagger(target === 'kpi' ? 80 : 50),
              easing: 'cubicBezier(0.16, 1, 0.3, 1)',
            });
          } else if (target === 'bars') {
            els.forEach((el) => {
              const h = parseFloat(el.dataset.h || '0');
              anime({
                targets: el,
                height: ['0%', `${h}%`],
                duration: 900,
                delay: anime.stagger(40),
                easing: 'easeOutExpo',
              });
            });
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [target, selector]);

  return ref;
}
