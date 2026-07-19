'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { DollarSign, TrendingUp, TrendingDown, PieChart, BarChart3 } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { assets, licenses, maintenances, branches, departments, employees } from '@/lib/mock-data';

export default function FinanceiroPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(70), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
    const fills = ref.current?.querySelectorAll<HTMLElement>('[data-fill]') || [];
    fills.forEach((f) => { const w = parseFloat(f.dataset.w || '0'); anime({ targets: f, width: ['0%', `${w}%`], duration: 900, delay: anime.stagger(60, { start: 300 }), easing: 'easeOutExpo' }); });
  }, []);

  const totalPurchase = assets.reduce((s, a) => s + a.purchaseValue, 0);
  const totalCurrent = assets.reduce((s, a) => s + a.currentValue, 0);
  const depreciation = totalPurchase - totalCurrent;
  const maintCost = maintenances.reduce((s, m) => s + m.cost, 0);
  const licCost = licenses.reduce((s, l) => s + l.used * l.monthlyCost, 0);

  const byBranch = branches.map((b) => ({ label: b, value: assets.filter((a) => a.branch === b).reduce((s, a) => s + a.currentValue, 0) })).sort((a, b) => b.value - a.value);
  const byDept = departments.map((d) => ({ label: d, value: assets.filter((a) => a.department === d).reduce((s, a) => s + a.currentValue, 0) })).sort((a, b) => b.value - a.value);
  const byEmp = employees.map((e) => ({ label: e.name, value: assets.filter((a) => a.assignee === e.name).reduce((s, a) => s + a.currentValue, 0) })).filter((e) => e.value > 0).sort((a, b) => b.value - a.value);
  const maxBranch = Math.max(...byBranch.map((b) => b.value));

  return (
    <div ref={ref}>
      <PageHeader title="Dashboard Financeiro" description="Valor investido, custos, depreciação e ROI dos ativos" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Valor de aquisição', value: totalPurchase, icon: DollarSign, tone: 'text-primary bg-primary/10' },
          { label: 'Valor atual', value: totalCurrent, icon: TrendingUp, tone: 'text-chart-2 bg-chart-2/10' },
          { label: 'Depreciação', value: depreciation, icon: TrendingDown, tone: 'text-chart-3 bg-chart-3/15' },
          { label: 'Manut. + Licenças/mês', value: maintCost + licCost, icon: PieChart, tone: 'text-chart-4 bg-chart-4/10' },
        ].map((k) => (
          <div key={k.label} data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className={`grid place-items-center h-10 w-10 rounded-xl ${k.tone}`}><k.icon className="h-5 w-5" /></div>
            <p className="mt-3 text-xl font-semibold">R$ {k.value.toLocaleString('pt-BR')}</p>
            <p className="text-xs text-muted-foreground">{k.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-4 flex items-center gap-2"><BarChart3 className="h-4 w-4 text-primary" /> Custo por filial</p>
          <div className="space-y-3">
            {byBranch.map((b) => (
              <div key={b.label}><div className="flex items-center justify-between text-xs mb-1"><span className="text-muted-foreground">{b.label}</span><span className="font-medium">R$ {b.value.toLocaleString('pt-BR')}</span></div><div className="h-2 rounded-full bg-muted overflow-hidden"><div data-fill data-w={(b.value / maxBranch) * 100} className="h-full rounded-full bg-primary" style={{ width: '0%' }} /></div></div>
            ))}
          </div>
        </div>
        <div data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-4 flex items-center gap-2"><PieChart className="h-4 w-4 text-chart-2" /> Custo por departamento</p>
          <div className="space-y-3">
            {byDept.map((d) => (
              <div key={d.label}><div className="flex items-center justify-between text-xs mb-1"><span className="text-muted-foreground">{d.label}</span><span className="font-medium">R$ {d.value.toLocaleString('pt-BR')}</span></div><div className="h-2 rounded-full bg-muted overflow-hidden"><div data-fill data-w={(d.value / Math.max(...byDept.map((x) => x.value))) * 100} className="h-full rounded-full bg-chart-2" style={{ width: '0%' }} /></div></div>
            ))}
          </div>
        </div>
      </div>

      <div data-anim className="mt-5 rounded-2xl border border-border bg-card p-5 shadow-soft">
        <p className="text-sm font-semibold mb-4">Custo por colaborador</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {byEmp.map((e) => (
            <div key={e.label} className="flex items-center justify-between rounded-lg border border-border/60 bg-background/60 p-3">
              <span className="text-xs font-medium truncate">{e.label}</span>
              <span className="text-xs text-muted-foreground">R$ {e.value.toLocaleString('pt-BR')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
