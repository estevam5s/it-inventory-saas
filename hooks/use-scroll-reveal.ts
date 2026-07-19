'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';

type RevealOptions = {
  delay?: number;
  y?: number;
  duration?: number;
  rotateX?: number;
  scale?: number;
  opacity?: number;
};

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(opts: RevealOptions = {}) {
  const ref = useRef<T>(null);
  const {
    delay = 0,
    y = 28,
    duration = 900,
    rotateX = 0,
    scale = 1,
    opacity = 0,
  } = opts;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    el.style.opacity = String(opacity);
    el.style.transform = `translateY(${y}px) scale(${scale * 0.98}) rotateX(${rotateX}deg)`;
    el.style.transformOrigin = 'center bottom';
    el.style.willChange = 'transform, opacity';
    el.style.transition = 'none';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          anime({
            targets: el,
            translateY: [y, 0],
            scale: [scale * 0.98, 1],
            rotateX: [rotateX, 0],
            opacity: [opacity, 1],
            duration,
            delay,
            easing: 'cubicBezier(0.16, 1, 0.3, 1)',
          });
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, y, duration, rotateX, scale, opacity]);

  return ref;
}

export function useStaggerReveal<T extends HTMLElement = HTMLDivElement>(
  childSelector: string,
  baseDelay = 80
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const children = Array.from(el.querySelectorAll<HTMLElement>(childSelector));
    if (prefersReduced) {
      children.forEach((c) => {
        c.style.opacity = '1';
        c.style.transform = 'none';
      });
      return;
    }
    children.forEach((c) => {
      c.style.opacity = '0';
      c.style.transform = 'translateY(24px)';
      c.style.willChange = 'transform, opacity';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          anime({
            targets: children,
            translateY: [24, 0],
            opacity: [0, 1],
            duration: 800,
            delay: anime.stagger(baseDelay, { start: 100 }),
            easing: 'cubicBezier(0.16, 1, 0.3, 1)',
          });
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [childSelector, baseDelay]);

  return ref;
}
