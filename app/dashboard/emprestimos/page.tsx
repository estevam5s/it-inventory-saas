'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { CalendarClock, Plus } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { movements } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export default function EmprestimosPage() {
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

  const loans = movements.filter((m) => m.type === 'Empréstimo' || m.type === 'Check-out');

  return (
    <div ref={ref}>
      <PageHeader
        title="Empréstimos"
        description="Controle de empréstimos entre filiais e colaboradores"
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Novo empréstimo</Button>}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loans.map((l) => (
          <div key={l.id} data-card className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card transition-all">
            <div className="flex items-center gap-3">
              <div className="grid place-items-center h-10 w-10 rounded-xl bg-chart-4/10 text-chart-4">
                <CalendarClock className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{l.assetName}</p>
                <p className="text-[11px] text-muted-foreground">{l.assetTag}</p>
              </div>
            </div>
            <div className="mt-4 space-y-1 text-xs">
              <p className="text-muted-foreground">De: <span className="text-foreground">{l.from}</span></p>
              <p className="text-muted-foreground">Para: <span className="text-foreground">{l.to}</span></p>
              <p className="text-muted-foreground">Data: <span className="text-foreground">{l.date}</span></p>
            </div>
            <button className="mt-4 w-full text-xs font-medium text-chart-2 hover:underline">Registrar devolução</button>
          </div>
        ))}
      </div>
    </div>
  );
}
