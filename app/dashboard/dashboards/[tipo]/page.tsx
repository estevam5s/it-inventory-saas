'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { PageHeader } from '@/components/dashboard/page-header';
import { assets, inventoryScore, complianceScore, alerts, licenses } from '@/lib/mock-data';
import { TrendingUp, ShieldCheck, AlertTriangle, DollarSign, Activity, Star } from 'lucide-react';

const dashboards = {
  executivo: { title: 'Dashboard Executivo', desc: 'Visão estratégica para gestores e C-level' },
  operacional: { title: 'Dashboard Operacional', desc: 'Visão operacional para a equipe de TI' },
  auditoria: { title: 'Dashboard de Auditoria', desc: 'Conformidade e trilhas de auditoria' },
  criticos: { title: 'Dashboard de Ativos Críticos', desc: 'Monitoramento de ativos críticos' },
  compliance: { title: 'Dashboard de Compliance', desc: 'Conformidade e governança patrimonial' },
};

export default function DashboardsPage({ params }: { params: { tipo: string } }) {
  const ref = useRef<HTMLDivElement>(null);
  const tipo = params.tipo;
  const cfg = dashboards[tipo as keyof typeof dashboards] || dashboards.executivo;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(70), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
    const fills = ref.current?.querySelectorAll<HTMLElement>('[data-fill]') || [];
    fills.forEach((f) => { const w = parseFloat(f.dataset.w || '0'); anime({ targets: f, width: ['0%', `${w}%`], duration: 900, delay: anime.stagger(60, { start: 300 }), easing: 'easeOutExpo' }); });
  }, [tipo]);

  const totalValue = assets.reduce((s, a) => s + a.currentValue, 0);
  const criticalAssets = assets.filter((a) => a.critical);

  return (
    <div ref={ref}>
      <PageHeader title={cfg.title} description={cfg.desc} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Score do inventário', value: `${inventoryScore}/100`, icon: Star, tone: 'text-chart-2 bg-chart-2/10' },
          { label: 'Compliance', value: `${complianceScore}%`, icon: ShieldCheck, tone: 'text-primary bg-primary/10' },
          { label: 'Ativos críticos', value: String(criticalAssets.length), icon: AlertTriangle, tone: 'text-chart-3 bg-chart-3/15' },
          { label: 'Valor patrimonial', value: `R$ ${(totalValue / 1000).toFixed(0)}k`, icon: DollarSign, tone: 'text-chart-4 bg-chart-4/10' },
        ].map((k) => (
          <div key={k.label} data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className={`grid place-items-center h-10 w-10 rounded-xl ${k.tone}`}><k.icon className="h-5 w-5" /></div>
            <p className="mt-3 text-xl font-semibold">{k.value}</p><p className="text-xs text-muted-foreground">{k.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-4 flex items-center gap-2"><Activity className="h-4 w-4 text-primary" /> Indicadores de saúde</p>
          <div className="space-y-3">
            {[{ l: 'Ativos com responsável definido', v: 92 }, { l: 'Ativos com garantia ativa', v: 78 }, { l: 'Licenças em conformidade', v: 84 }, { l: 'Inventário atualizado (30d)', v: 96 }].map((s) => (
              <div key={s.l}><div className="flex justify-between text-xs mb-1"><span className="text-muted-foreground">{s.l}</span><span className="font-semibold">{s.v}%</span></div><div className="h-2 rounded-full bg-muted overflow-hidden"><div data-fill data-w={s.v} className="h-full rounded-full bg-chart-2" style={{ width: '0%' }} /></div></div>
            ))}
          </div>
        </div>
        <div data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-3 flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-chart-3" /> Alertas & ações recomendadas</p>
          <div className="space-y-2.5">
            {alerts.slice(0, 5).map((a) => (
              <div key={a.id} className="flex items-center gap-2 text-xs"><span className={`h-2 w-2 rounded-full ${a.level === 'critical' ? 'bg-destructive' : a.level === 'warning' ? 'bg-chart-3' : 'bg-primary'}`} /><span className="flex-1">{a.title}</span><span className="text-[11px] text-muted-foreground">{a.date}</span></div>
            ))}
          </div>
        </div>
      </div>

      {tipo === 'criticos' && (
        <div data-anim className="mt-5 rounded-2xl border border-border bg-card shadow-soft overflow-hidden overflow-x-auto">
          <div className="p-5 pb-3"><p className="text-sm font-semibold">Ativos críticos monitorados</p></div>
          <table className="w-full text-sm min-w-[640px]">
            <thead><tr className="border-y border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground"><th className="px-4 py-2.5 font-medium">Ativo</th><th className="px-4 py-2.5 font-medium">Status</th><th className="px-4 py-2.5 font-medium">Filial</th><th className="px-4 py-2.5 font-medium text-right">Valor</th></tr></thead>
            <tbody>
              {criticalAssets.map((a) => (
                <tr key={a.id} className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-3"><div className="flex items-center gap-2"><AlertTriangle className="h-3.5 w-3.5 text-chart-3" /><div><p className="font-medium">{a.name}</p><p className="text-[11px] text-muted-foreground">{a.tag}</p></div></div></td>
                  <td className="px-4 py-3 text-muted-foreground">{a.status}</td>
                  <td className="px-4 py-3 text-muted-foreground">{a.branch}</td>
                  <td className="px-4 py-3 text-right font-medium">R$ {a.currentValue.toLocaleString('pt-BR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
