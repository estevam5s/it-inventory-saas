'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { Tags, Plus } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { assets } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export default function CategoriasPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({
      targets: ref.current?.querySelectorAll('[data-card]'),
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 700,
      delay: anime.stagger(70),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  const categories = Array.from(new Set(assets.map((a) => a.category)));
  const counts = categories.map((c) => ({
    name: c,
    count: assets.filter((a) => a.category === c).length,
    value: assets.filter((a) => a.category === c).reduce((s, a) => s + a.purchaseValue, 0),
  }));

  return (
    <div ref={ref}>
      <PageHeader
        title="Categorias"
        description={`${categories.length} categorias de ativos`}
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Nova categoria</Button>}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {counts.map((c) => (
          <div key={c.name} data-card className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all">
            <div className="grid place-items-center h-10 w-10 rounded-xl bg-primary/10 text-primary">
              <Tags className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-semibold">{c.name}</h3>
            <p className="text-xs text-muted-foreground">{c.count} ativos</p>
            <p className="mt-2 text-lg font-semibold">R$ {c.value.toLocaleString('pt-BR')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
