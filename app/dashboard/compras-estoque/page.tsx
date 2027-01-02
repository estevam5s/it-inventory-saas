'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Plus, Download, CheckCircle2, XCircle, Clock, Package, ShoppingCart, Boxes } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { purchaseRequests, stockItems } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const reqTone: Record<string, string> = {
  'Pendente': 'bg-chart-3/15 text-chart-3', 'Aprovada': 'bg-chart-2/10 text-chart-2',
  'Reprovada': 'bg-destructive/10 text-destructive', 'Comprado': 'bg-primary/10 text-primary',
};
const typeTone: Record<string, string> = {
  'Equipamento': 'bg-primary/10 text-primary', 'Peça': 'bg-chart-4/10 text-chart-4',
  'Acessório': 'bg-chart-2/10 text-chart-2', 'Consumível': 'bg-chart-3/15 text-chart-3',
};

export default function ComprasEstoquePage() {
  const ref = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<'compras' | 'estoque'>('compras');
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(50), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, [tab]);

  return (
    <div ref={ref}>
      <PageHeader title="Compras & Estoque" description="Solicitações de compra, aprovações e controle de estoque"
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Nova solicitação</Button>} />
      <div className="flex gap-1 mb-5 rounded-xl border border-border bg-card p-1 w-fit">
        {([['compras','Solicitações de compra'],['estoque','Controle de estoque']] as const).map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab===k?'bg-primary text-primary-foreground shadow-soft':'text-muted-foreground hover:text-foreground'}`}>{l}</button>
        ))}
      </div>

      {tab === 'compras' && (
        <div data-anim className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden overflow-x-auto">
          <table className="w-full text-sm min-w-[820px]">
            <thead><tr className="border-b border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-medium">Código</th><th className="px-4 py-3 font-medium">Item</th><th className="px-4 py-3 font-medium">Solicitante</th><th className="px-4 py-3 font-medium">Depto</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium text-right">Valor est.</th><th className="px-4 py-3 font-medium text-right">Ação</th>
            </tr></thead>
            <tbody>
              {purchaseRequests.map((p) => (
                <tr key={p.id} className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-3 font-medium">{p.code}</td>
                  <td className="px-4 py-3"><p className="font-medium">{p.item}</p><p className="text-[11px] text-muted-foreground">Qtd: {p.quantity}</p></td>
                  <td className="px-4 py-3 text-muted-foreground">{p.requester}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.department}</td>
                  <td className="px-4 py-3"><span className={`text-[11px] font-medium px-2 py-0.5 rounded ${reqTone[p.status]}`}>{p.status}</span></td>
                  <td className="px-4 py-3 text-right font-medium">R$ {p.estimatedValue.toLocaleString('pt-BR')}</td>
                  <td className="px-4 py-3 text-right">
                    {p.status === 'Pendente' && (
                      <div className="flex justify-end gap-1">
                        <button className="grid place-items-center h-7 w-7 rounded-lg bg-chart-2/10 text-chart-2 hover:bg-chart-2/20 transition-colors"><CheckCircle2 className="h-3.5 w-3.5" /></button>
                        <button className="grid place-items-center h-7 w-7 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"><XCircle className="h-3.5 w-3.5" /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'estoque' && (
        <div data-anim className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stockItems.map((s) => {
            const low = s.quantity < s.min;
            return (
              <div key={s.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card transition-all">
                <div className="flex items-center justify-between">
                  <div className={`grid place-items-center h-10 w-10 rounded-xl ${typeTone[s.type]}`}><Package className="h-5 w-5" /></div>
                  {low && <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-destructive/10 text-destructive">Estoque baixo</span>}
                </div>
                <h3 className="mt-3 text-sm font-semibold">{s.name}</h3>
                <p className="text-xs text-muted-foreground">{s.type} · {s.location}</p>
                <div className="mt-3 flex items-end justify-between">
                  <div><p className="text-2xl font-semibold">{s.quantity}<span className="text-sm text-muted-foreground"> {s.unit}</span></p><p className="text-[11px] text-muted-foreground">Mín: {s.min} {s.unit}</p></div>
                  <div className="h-2 w-24 rounded-full bg-muted overflow-hidden"><div className={`h-full rounded-full ${low ? 'bg-destructive' : 'bg-chart-2'}`} style={{ width: `${Math.min(100, (s.quantity / (s.min * 3)) * 100)}%` }} /></div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
