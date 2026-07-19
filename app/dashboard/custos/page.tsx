'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { assets, licenses, maintenances } from '@/lib/mock-data';

export default function CustosPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({
      targets: ref.current?.querySelectorAll('[data-anim]'),
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 700,
      delay: anime.stagger(90),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  const totalAssets = assets.reduce((s, a) => s + a.purchaseValue, 0);
  const totalMaint = maintenances.reduce((s, m) => s + m.cost, 0);
  const totalLic = licenses.reduce((s, l) => s + l.used * 240, 0);

  const byBranch = Array.from(new Set(assets.map((a) => a.branch))).map((b) => ({
    branch: b,
    value: assets.filter((a) => a.branch === b).reduce((s, a) => s + a.purchaseValue, 0),
  })).sort((a, b) => b.value - a.value);
  const maxBranch = Math.max(...byBranch.map((b) => b.value));

  return (
    <div ref={ref}>
      <PageHeader title="Custos de TI" description="Análise financeira do inventário e operação" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Investimento em ativos', value: totalAssets, icon: DollarSign, tone: 'text-primary bg-primary/10', up: true },
          { label: 'Manutenções (mês)', value: totalMaint, icon: TrendingDown, tone: 'text-chart-3 bg-chart-3/15', up: false },
          { label: 'Licenças (est. mensal)', value: totalLic, icon: TrendingUp, tone: 'text-chart-2 bg-chart-2/10', up: true },
        ].map((k) => (
          <div key={k.label} data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className={`grid place-items-center h-10 w-10 rounded-xl ${k.tone}`}>
              <k.icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight">R$ {k.value.toLocaleString('pt-BR')}</p>
            <p className="text-xs text-muted-foreground">{k.label}</p>
          </div>
        ))}
      </div>

      <div data-anim className="mt-5 rounded-2xl border border-border bg-card p-5 shadow-soft">
        <p className="text-sm font-semibold mb-4">Custo por filial</p>
        <div className="space-y-3">
          {byBranch.map((b) => (
            <div key={b.branch}>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-muted-foreground">{b.branch}</span>
                <span className="font-medium">R$ {b.value.toLocaleString('pt-BR')}</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${(b.value / maxBranch) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
