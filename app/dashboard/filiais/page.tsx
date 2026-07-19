'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { Plus, Building2, MapPin, Users } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { assets, branches, employees } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export default function FiliaisPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({
      targets: ref.current?.querySelectorAll('[data-card]'),
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 700,
      delay: anime.stagger(80),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  return (
    <div ref={ref}>
      <PageHeader
        title="Filiais"
        description={`${branches.length} unidades cadastradas`}
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Nova filial</Button>}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {branches.map((b) => {
          const assetCount = assets.filter((a) => a.branch === b).length;
          const empCount = employees.filter((e) => e.branch === b).length;
          return (
            <div key={b} data-card className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="grid place-items-center h-11 w-11 rounded-xl bg-primary/10 text-primary">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{b}</p>
                  <p className="text-[11px] text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" /> Brasil</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg border border-border/60 bg-background/60 p-3">
                  <p className="text-muted-foreground">Ativos</p>
                  <p className="text-lg font-semibold">{assetCount}</p>
                </div>
                <div className="rounded-lg border border-border/60 bg-background/60 p-3">
                  <p className="text-muted-foreground flex items-center gap-1"><Users className="h-3 w-3" /> Colab.</p>
                  <p className="text-lg font-semibold">{empCount}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
