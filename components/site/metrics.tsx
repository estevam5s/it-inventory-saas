'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { useInView } from '@/hooks/use-in-view';
import { SectionHeading } from './section-heading';

const metrics = [
  { value: 50000, suffix: '+', label: 'Ativos gerenciados' },
  { value: 2000, suffix: '+', label: 'Empresas ativas' },
  { value: 99.9, suffix: '%', label: 'Disponibilidade', decimals: 1 },
  { value: 1000000, suffix: '+', label: 'Movimentações' },
];

function format(n: number, decimals = 0) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(decimals)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(decimals || 0)}k`;
  return n.toFixed(decimals);
}

export function Metrics() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [vals, setVals] = useState<number[]>(metrics.map(() => 0));
  const valsRef = useRef<number[]>(metrics.map(() => 0));

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVals(metrics.map((m) => m.value));
      return;
    }
    const counters = metrics.map((m) => ({ v: 0 }));
    counters.forEach((c, i) => {
      anime({
        targets: c,
        v: metrics[i].value,
        duration: 1800,
        easing: 'easeOutExpo',
        round: metrics[i].decimals ? Math.pow(10, metrics[i].decimals as number) : 1,
        update: () => {
          valsRef.current[i] = c.v;
          setVals([...valsRef.current]);
        },
      });
    });
  }, [inView]);

  return (
    <section className="py-20 sm:py-24">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Métricas"
          title="Números que constroem confiança"
          subtitle="Milhares de empresas já controlam seus ativos de TI com a nossa plataforma."
        />
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className="rounded-2xl border border-border/70 bg-card p-6 text-center shadow-soft"
            >
              <p className="text-3xl sm:text-4xl font-semibold tracking-tight gradient-text">
                {format(vals[i], m.decimals)}
                {m.suffix}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
