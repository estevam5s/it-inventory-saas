'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { assets } from '@/lib/mock-data';

export default function GarantiasPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({
      targets: ref.current?.querySelectorAll('[data-row]'),
      opacity: [0, 1],
      translateX: [-12, 0],
      duration: 500,
      delay: anime.stagger(40),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  const today = new Date('2024-05-12');
  const rows = assets.map((a) => {
    const end = new Date(a.warrantyEnd);
    const days = Math.round((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return { ...a, daysLeft: days };
  }).sort((a, b) => a.daysLeft - b.daysLeft);

  return (
    <div ref={ref}>
      <PageHeader title="Garantias" description="Acompanhe vigência e vencimentos de garantia" />
      <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="border-b border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-medium">Ativo</th>
              <th className="px-4 py-3 font-medium">Tag</th>
              <th className="px-4 py-3 font-medium">Fim da garantia</th>
              <th className="px-4 py-3 font-medium">Situação</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => {
              const expired = a.daysLeft < 0;
              const expiring = a.daysLeft >= 0 && a.daysLeft <= 30;
              return (
                <tr key={a.id} data-row className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-3 font-medium">{a.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{a.tag}</td>
                  <td className="px-4 py-3 text-muted-foreground">{a.warrantyEnd}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md ${
                      expired ? 'bg-destructive/10 text-destructive' : expiring ? 'bg-chart-3/15 text-chart-3' : 'bg-chart-2/10 text-chart-2'
                    }`}>
                      {expired ? <AlertTriangle className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
                      {expired ? `Expirada há ${Math.abs(a.daysLeft)}d` : expiring ? `Expira em ${a.daysLeft}d` : `${a.daysLeft}d restantes`}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
