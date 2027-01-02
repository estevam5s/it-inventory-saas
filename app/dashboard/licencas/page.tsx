'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Plus, ShieldCheck, KeyRound, RefreshCw, Calendar } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { licenses, subscriptions } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const statusTone: Record<string, string> = {
  'Ativa': 'bg-chart-2/10 text-chart-2', 'Expirando': 'bg-chart-3/15 text-chart-3', 'Expirada': 'bg-destructive/10 text-destructive',
};

export default function LicencasPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<'licencas' | 'assinaturas' | 'calendario'>('licencas');
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(60), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, [tab]);

  return (
    <div ref={ref}>
      <PageHeader title="Licenças & Assinaturas" description="Chaves, assentos, renovações e calendário de vencimentos"
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Nova licença</Button>} />
      <div className="flex gap-1 mb-5 rounded-xl border border-border bg-card p-1 w-fit">
        {([['licencas','Licenças'],['assinaturas','Assinaturas'],['calendario','Calendário']] as const).map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab===k?'bg-primary text-primary-foreground shadow-soft':'text-muted-foreground hover:text-foreground'}`}>{l}</button>
        ))}
      </div>

      {tab === 'licencas' && (
        <div data-anim className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {licenses.map((l) => {
            const pct = Math.round((l.used / l.seats) * 100);
            return (
              <div key={l.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all">
                <div className="flex items-center justify-between">
                  <div className="grid place-items-center h-10 w-10 rounded-xl bg-primary/10 text-primary"><ShieldCheck className="h-5 w-5" /></div>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded ${statusTone[l.status]}`}>{l.status}</span>
                </div>
                <h3 className="mt-3 text-sm font-semibold">{l.name}</h3>
                <p className="text-xs text-muted-foreground">{l.vendor}</p>
                <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground"><KeyRound className="h-3 w-3" /> {l.key}</div>
                <div className="mt-3"><div className="flex items-center justify-between text-xs mb-1"><span className="text-muted-foreground">{l.used}/{l.seats} assentos</span><span className="font-medium">{pct}%</span></div><div className="h-2 rounded-full bg-muted overflow-hidden"><div className={`h-full rounded-full ${pct > 90 ? 'bg-chart-3' : 'bg-primary'}`} style={{ width: `${pct}%` }} /></div></div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground"><span>Início: {l.start}</span><span>Fim: {l.end}</span></div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'assinaturas' && (
        <div data-anim className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {subscriptions.map((s) => (
            <div key={s.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card transition-all flex items-center gap-4">
              <div className="grid place-items-center h-12 w-12 rounded-xl bg-primary/10 text-primary"><RefreshCw className="h-6 w-6" /></div>
              <div className="flex-1 min-w-0"><h3 className="text-sm font-semibold">{s.name}</h3><p className="text-xs text-muted-foreground">{s.vendor} · {s.cycle}</p><p className="text-[11px] text-muted-foreground">Próxima renovação: {s.nextRenewal}</p></div>
              <div className="text-right"><p className="text-lg font-semibold">R$ {s.cost.toLocaleString('pt-BR')}</p><span className={`text-[11px] font-medium px-2 py-0.5 rounded ${statusTone[s.status]}`}>{s.status}</span></div>
            </div>
          ))}
        </div>
      )}

      {tab === 'calendario' && (
        <div data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-4 flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /> Vencimentos próximos</p>
          <div className="space-y-2.5">
            {[...licenses, ...subscriptions].sort((a: any, b: any) => new Date(a.end || a.nextRenewal).getTime() - new Date(b.end || b.nextRenewal).getTime()).map((item: any, i) => (
              <div key={i} className="flex items-center gap-3 rounded-lg border border-border/60 bg-background/60 p-3">
                <div className="grid place-items-center h-9 w-9 rounded-lg bg-primary/10 text-primary"><Calendar className="h-4 w-4" /></div>
                <div className="flex-1"><p className="text-xs font-medium">{item.name}</p><p className="text-[11px] text-muted-foreground">{item.vendor}</p></div>
                <span className="text-xs text-muted-foreground">{item.end || item.nextRenewal}</span>
                <span className={`text-[11px] font-medium px-2 py-0.5 rounded ${statusTone[item.status]}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
