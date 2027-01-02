'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { Plus, Mail, Phone } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { employees } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export default function ColaboradoresPage() {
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

  return (
    <div ref={ref}>
      <PageHeader
        title="Colaboradores"
        description={`${employees.length} colaboradores cadastrados`}
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Novo colaborador</Button>}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {employees.map((e) => (
          <div key={e.id} data-card className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="grid place-items-center h-12 w-12 rounded-full bg-primary/15 text-primary font-semibold">
                {e.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{e.name}</p>
                <p className="text-xs text-muted-foreground truncate">{e.role}</p>
              </div>
            </div>
            <div className="mt-4 space-y-1 text-xs text-muted-foreground">
              <p>Filial: <span className="text-foreground">{e.branch}</span></p>
              <p>Departamento: <span className="text-foreground">{e.department}</span></p>
              <p>Ativos vinculados: <span className="text-foreground font-medium">{e.assets}</span></p>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="grid place-items-center h-8 w-8 rounded-lg border border-border hover:bg-muted transition-colors"><Mail className="h-3.5 w-3.5" /></button>
              <button className="grid place-items-center h-8 w-8 rounded-lg border border-border hover:bg-muted transition-colors"><Phone className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
