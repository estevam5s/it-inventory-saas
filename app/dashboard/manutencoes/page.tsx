'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Plus, Wrench, FileText, Calendar } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { maintenances, suppliers, contracts } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const statusTone: Record<string, string> = {
  'Agendada': 'bg-chart-4/10 text-chart-4',
  'Em andamento': 'bg-chart-3/15 text-chart-3',
  'Concluída': 'bg-chart-2/10 text-chart-2',
};
const contractTone: Record<string, string> = {
  'Ativo': 'bg-chart-2/10 text-chart-2',
  'Expirando': 'bg-chart-3/15 text-chart-3',
  'Expirado': 'bg-destructive/10 text-destructive',
};

export default function ManutencoesPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<'os' | 'fornecedores' | 'contratos'>('os');
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(50), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, [tab]);

  return (
    <div ref={ref}>
      <PageHeader title="Manutenções & Fornecedores" description="OS preventivas/corretivas, contratos e fornecedores"
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Nova OS</Button>} />

      <div className="flex gap-1 mb-5 rounded-xl border border-border bg-card p-1 w-fit">
        {([['os','Ordens de serviço'],['fornecedores','Fornecedores'],['contratos','Contratos']] as const).map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab===k?'bg-primary text-primary-foreground shadow-soft':'text-muted-foreground hover:text-foreground'}`}>{l}</button>
        ))}
      </div>

      {tab === 'os' && (
        <div data-anim className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden overflow-x-auto">
          <table className="w-full text-sm min-w-[760px]">
            <thead><tr className="border-b border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-medium">Ativo</th><th className="px-4 py-3 font-medium">Tipo</th><th className="px-4 py-3 font-medium">Fornecedor</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium">Data</th><th className="px-4 py-3 font-medium text-right">Custo</th>
            </tr></thead>
            <tbody>
              {maintenances.map((m) => (
                <tr key={m.id} className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-3"><p className="font-medium">{m.assetName}</p><p className="text-[11px] text-muted-foreground">{m.assetTag}</p></td>
                  <td className="px-4 py-3 text-muted-foreground">{m.type}</td>
                  <td className="px-4 py-3 text-muted-foreground">{m.provider}</td>
                  <td className="px-4 py-3"><span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium ${statusTone[m.status]}`}>{m.status}</span></td>
                  <td className="px-4 py-3 text-muted-foreground">{m.date}</td>
                  <td className="px-4 py-3 text-right font-medium">R$ {m.cost.toLocaleString('pt-BR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'fornecedores' && (
        <div data-anim className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {suppliers.map((s) => (
            <div key={s.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between">
                <div className="grid place-items-center h-10 w-10 rounded-xl bg-primary/10 text-primary"><Wrench className="h-5 w-5" /></div>
                <span className="text-xs font-semibold text-chart-3">★ {s.rating}</span>
              </div>
              <h3 className="mt-3 text-sm font-semibold">{s.name}</h3>
              <p className="text-xs text-muted-foreground">{s.category} · {s.cnpj}</p>
              <p className="mt-2 text-[11px] text-muted-foreground">{s.contact} · {s.email}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'contratos' && (
        <div data-anim className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead><tr className="border-b border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-medium">Contrato</th><th className="px-4 py-3 font-medium">Fornecedor</th><th className="px-4 py-3 font-medium">Tipo</th><th className="px-4 py-3 font-medium">Vigência</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium text-right">Valor</th>
            </tr></thead>
            <tbody>
              {contracts.map((c) => (
                <tr key={c.id} className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-3 font-medium">{c.code}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.supplier}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.type}</td>
                  <td className="px-4 py-3 text-[11px] text-muted-foreground">{c.start} → {c.end}</td>
                  <td className="px-4 py-3"><span className={`text-[11px] font-medium px-2 py-0.5 rounded ${contractTone[c.status]}`}>{c.status}</span></td>
                  <td className="px-4 py-3 text-right font-medium">R$ {c.value.toLocaleString('pt-BR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
