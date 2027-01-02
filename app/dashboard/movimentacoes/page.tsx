'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { ArrowLeftRight, Plus, Download, CheckCircle2, Clock, XCircle, CalendarClock, MapPin } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { movements, branches } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const typeTone: Record<string, string> = {
  'Check-in': 'bg-primary/10 text-primary',
  'Check-out': 'bg-chart-2/10 text-chart-2',
  'Empréstimo': 'bg-chart-4/10 text-chart-4',
  'Transferência': 'bg-chart-5/10 text-chart-5',
  'Manutenção': 'bg-chart-3/15 text-chart-3',
  'Reserva': 'bg-muted text-muted-foreground',
};

const statusTone: Record<string, { tone: string; icon: typeof Clock }> = {
  'Concluída': { tone: 'text-chart-2', icon: CheckCircle2 },
  'Pendente': { tone: 'text-chart-3', icon: Clock },
  'Aprovada': { tone: 'text-primary', icon: CheckCircle2 },
};

export default function MovimentacoesPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<'todas' | 'transferencias' | 'emprestimos' | 'reservas' | 'aprovacoes'>('todas');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const rows = ref.current?.querySelectorAll<HTMLElement>('[data-row]');
    if (rows) anime({ targets: rows, opacity: [0, 1], translateX: [-12, 0], duration: 500, delay: anime.stagger(40), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, [tab]);

  const filtered = movements.filter((m) => {
    if (tab === 'transferencias') return m.type === 'Transferência';
    if (tab === 'emprestimos') return m.type === 'Empréstimo';
    if (tab === 'reservas') return m.type === 'Reserva';
    if (tab === 'aprovacoes') return m.status === 'Pendente';
    return true;
  });

  const pending = movements.filter((m) => m.status === 'Pendente');

  return (
    <div ref={ref}>
      <PageHeader
        title="Movimentações"
        description="Transferências, empréstimos, reservas e aprovações de equipamentos"
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1.5" /> Exportar</Button>
            <Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Nova movimentação</Button>
          </div>
        }
      />

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 mb-5 rounded-xl border border-border bg-card p-1 w-fit">
        {([
          ['todas', 'Todas'], ['transferencias', 'Transferências'], ['emprestimos', 'Empréstimos'],
          ['reservas', 'Reservas'], ['aprovacoes', `Aprovações${pending.length ? ` (${pending.length})` : ''}`],
        ] as const).map(([k, label]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab === k ? 'bg-primary text-primary-foreground shadow-soft' : 'text-muted-foreground hover:text-foreground'}`}>{label}</button>
        ))}
      </div>

      {/* Approval cards */}
      {tab === 'aprovacoes' && pending.length > 0 && (
        <div className="mb-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {pending.map((m) => (
            <div key={m.id} className="rounded-2xl border border-dashed border-chart-3/40 bg-chart-3/5 p-4 flex items-center gap-3">
              <div className="grid place-items-center h-10 w-10 rounded-xl bg-chart-3/15 text-chart-3"><Clock className="h-5 w-5" /></div>
              <div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{m.assetName}</p><p className="text-xs text-muted-foreground">{m.type} · {m.from} → {m.to}</p></div>
              <div className="flex gap-1.5">
                <Button size="sm" className="h-8 px-3"><CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Aprovar</Button>
                <Button size="sm" variant="outline" className="h-8 px-3"><XCircle className="h-3.5 w-3.5 mr-1" /> Recusar</Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden overflow-x-auto">
        <table className="w-full text-sm min-w-[860px]">
          <thead>
            <tr className="border-b border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-medium">Ativo</th><th className="px-4 py-3 font-medium">Tipo</th>
              <th className="px-4 py-3 font-medium">De</th><th className="px-4 py-3 font-medium">Para</th>
              <th className="px-4 py-3 font-medium">Responsável</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium">Data</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => {
              const st = statusTone[m.status];
              return (
                <tr key={m.id} data-row className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-3"><p className="font-medium">{m.assetName}</p><p className="text-[11px] text-muted-foreground">{m.assetTag}</p></td>
                  <td className="px-4 py-3"><span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium ${typeTone[m.type]}`}>{m.type}</span></td>
                  <td className="px-4 py-3 text-muted-foreground">{m.from}</td>
                  <td className="px-4 py-3 text-muted-foreground">{m.to}</td>
                  <td className="px-4 py-3 text-muted-foreground">{m.user}</td>
                  <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 text-[11px] font-medium ${st.tone}`}><st.icon className="h-3 w-3" /> {m.status}</span></td>
                  <td className="px-4 py-3 text-[11px] text-muted-foreground">{m.date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
