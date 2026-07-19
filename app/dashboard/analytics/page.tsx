'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Search, Filter, Star, TrendingUp, Activity, Gauge } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { assets, branches, departments } from '@/lib/mock-data';

export default function AnalyticsPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(60), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
    const bars = ref.current?.querySelectorAll<HTMLElement>('[data-bar]') || [];
    bars.forEach((b) => { const h = parseFloat(b.dataset.h || '0'); anime({ targets: b, height: ['0%', `${h}%`], duration: 900, delay: anime.stagger(40, { start: 300 }), easing: 'easeOutExpo' }); });
  }, []);

  const kpis = [
    { label: 'Taxa de utilização', value: '86%', icon: Gauge, tone: 'text-primary bg-primary/10' },
    { label: 'Tempo médio de checkout', value: '2.4 dias', icon: Activity, tone: 'text-chart-2 bg-chart-2/10' },
    { label: 'Custo médio por ativo', value: 'R$ 8.2k', icon: TrendingUp, tone: 'text-chart-4 bg-chart-4/10' },
    { label: 'Score de inventário', value: '87/100', icon: Star, tone: 'text-chart-3 bg-chart-3/15' },
  ];

  return (
    <div ref={ref}>
      <PageHeader title="Dashboard Analítico" description="KPIs, gráficos interativos, filtros avançados e busca inteligente" />
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 h-10 text-sm flex-1 max-w-md">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Busca inteligente em todos os dados…" className="flex-1 bg-transparent outline-none" />
        </div>
        <div className="flex gap-2">
          <select className="h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none"><option>Todas as filiais</option>{branches.map((b) => <option key={b}>{b}</option>)}</select>
          <select className="h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none"><option>Todos os deptos</option>{departments.map((d) => <option key={d}>{d}</option>)}</select>
          <button className="grid place-items-center h-10 w-10 rounded-lg border border-border bg-card hover:bg-muted"><Filter className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className={`grid place-items-center h-10 w-10 rounded-xl ${k.tone}`}><k.icon className="h-5 w-5" /></div>
            <p className="mt-3 text-xl font-semibold">{k.value}</p>
            <p className="text-xs text-muted-foreground">{k.label}</p>
          </div>
        ))}
      </div>

      <div data-anim className="mt-5 rounded-2xl border border-border bg-card p-5 shadow-soft">
        <p className="text-sm font-semibold mb-4">Utilização por categoria · interativo</p>
        <div className="flex items-end gap-2 h-52">
          {[68, 82, 54, 91, 73, 88, 62, 79].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div data-bar data-h={h} className="w-full rounded-t-md bg-gradient-to-t from-primary/30 to-primary/80 min-h-[2px]" style={{ height: '0%' }} />
              <span className="text-[10px] text-muted-foreground">{['Notebook', 'Servidor', 'Rede', 'Periférico', 'Software', 'Monitor', 'Impressora', 'Desktop'][i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-3">Ativos por status</p>
          <div className="space-y-2.5">
            {['Em uso', 'Disponível', 'Em manutenção', 'Emprestado', 'Desativado', 'Perdido'].map((s) => {
              const c = assets.filter((a) => a.status === s).length;
              return <div key={s}><div className="flex justify-between text-xs mb-1"><span className="text-muted-foreground">{s}</span><span className="font-medium">{c}</span></div><div className="h-2 rounded-full bg-muted overflow-hidden"><div className="h-full rounded-full bg-primary" style={{ width: `${(c / 8) * 100}%` }} /></div></div>;
            })}
          </div>
        </div>
        <div data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-3">Tendência de aquisições · 12 meses</p>
          <div className="flex items-end gap-1.5 h-40">
            {[42, 58, 35, 71, 64, 88, 52, 79, 67, 94, 73, 86].map((h, i) => (
              <div key={i} data-bar data-h={h} className="flex-1 rounded-t-md bg-gradient-to-t from-chart-2/30 to-chart-2/80 min-h-[2px]" style={{ height: '0%' }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
