'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { Plus, Package, RotateCcw, Search, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { portalRequests, assets } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const statusTone: Record<string, string> = {
  'Pendente': 'bg-chart-3/15 text-chart-3', 'Aprovado': 'bg-chart-2/10 text-chart-2',
  'Recusado': 'bg-destructive/10 text-destructive', 'Concluído': 'bg-primary/10 text-primary',
};
const typeIcon: Record<string, typeof Package> = { Solicitar: Package, Devolver: RotateCcw, Consultar: Search };

export default function PortalColaboradorPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(70), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, []);

  const available = assets.filter((a) => a.status === 'Disponível');

  return (
    <div ref={ref}>
      <PageHeader title="Portal do Colaborador" description="Autoatendimento para solicitar, devolver ou consultar equipamentos"
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Nova solicitação</Button>} />

      {/* Quick actions */}
      <div data-anim className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        {[{ icon: Package, label: 'Solicitar equipamento', desc: 'Peça um ativo disponível' },
          { icon: RotateCcw, label: 'Devolver equipamento', desc: 'Registre a devolução' },
          { icon: Search, label: 'Consultar meus ativos', desc: 'Veja o que está com você' }].map((c) => (
          <div key={c.label} className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all cursor-pointer">
            <div className="grid place-items-center h-11 w-11 rounded-xl bg-primary/10 text-primary"><c.icon className="h-5 w-5" /></div>
            <p className="mt-3 text-sm font-semibold">{c.label}</p><p className="text-xs text-muted-foreground">{c.desc}</p>
          </div>
        ))}
      </div>

      {/* Available assets */}
      <div data-anim className="rounded-2xl border border-border bg-card p-5 shadow-soft mb-5">
        <p className="text-sm font-semibold mb-3">Equipamentos disponíveis</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {available.map((a) => (
            <div key={a.id} className="flex items-center justify-between rounded-lg border border-border/60 bg-background/60 p-3 hover:border-primary/30 transition-colors">
              <div><p className="text-xs font-medium">{a.name}</p><p className="text-[11px] text-muted-foreground">{a.tag}</p></div>
              <Button size="sm" variant="outline" className="h-7 text-xs">Solicitar</Button>
            </div>
          ))}
        </div>
      </div>

      {/* My requests */}
      <div data-anim className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden overflow-x-auto">
        <div className="p-5 pb-3"><p className="text-sm font-semibold">Minhas solicitações</p></div>
        <table className="w-full text-sm min-w-[640px]">
          <thead><tr className="border-y border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
            <th className="px-4 py-2.5 font-medium">Colaborador</th><th className="px-4 py-2.5 font-medium">Tipo</th><th className="px-4 py-2.5 font-medium">Item</th><th className="px-4 py-2.5 font-medium">Status</th><th className="px-4 py-2.5 font-medium">Data</th>
          </tr></thead>
          <tbody>
            {portalRequests.map((r) => {
              const Icon = typeIcon[r.type];
              return (
                <tr key={r.id} className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-3 font-medium">{r.employee}</td>
                  <td className="px-4 py-3"><span className="inline-flex items-center gap-1.5 text-xs"><Icon className="h-3.5 w-3.5 text-muted-foreground" />{r.type}</span></td>
                  <td className="px-4 py-3 text-muted-foreground">{r.item}</td>
                  <td className="px-4 py-3"><span className={`text-[11px] font-medium px-2 py-0.5 rounded ${statusTone[r.status]}`}>{r.status}</span></td>
                  <td className="px-4 py-3 text-[11px] text-muted-foreground">{r.date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
