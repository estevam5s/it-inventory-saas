'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { ScanLine, QrCode, Barcode, Smartphone, ClipboardCheck, AlertTriangle, Plus, CheckCircle2, XCircle } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { inventorySessions, divergences } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const scopeTone: Record<string, string> = {
  'Completo': 'bg-primary/10 text-primary',
  'Parcial': 'bg-chart-4/10 text-chart-4',
  'Por setor': 'bg-chart-2/10 text-chart-2',
};

const statusTone: Record<string, string> = {
  'Em andamento': 'bg-chart-3/15 text-chart-3',
  'Concluída': 'bg-chart-2/10 text-chart-2',
  'Agendada': 'bg-muted text-muted-foreground',
};

const sevTone: Record<string, string> = {
  alta: 'bg-destructive/10 text-destructive',
  média: 'bg-chart-3/15 text-chart-3',
  baixa: 'bg-chart-2/10 text-chart-2',
};

export default function InventarioPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(70), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, []);

  return (
    <div ref={ref}>
      <PageHeader
        title="Inventário físico"
        description="Contagem por QR Code, código de barras e dispositivo móvel · auditoria e reconciliação"
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Nova contagem</Button>}
      />

      {/* Scanner methods */}
      <div data-anim className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { icon: QrCode, label: 'QR Code', desc: 'Escaneie etiquetas' },
          { icon: Barcode, label: 'Código de barras', desc: 'Leitor USB ou câmera' },
          { icon: Smartphone, label: 'Dispositivo móvel', desc: 'App mobile offline' },
          { icon: ScanLine, label: 'Inventário rápido', desc: 'Busca manual por tag' },
        ].map((m) => (
          <div key={m.label} className="rounded-2xl border border-border bg-card p-4 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all">
            <div className="grid place-items-center h-10 w-10 rounded-xl bg-primary/10 text-primary"><m.icon className="h-5 w-5" /></div>
            <p className="mt-2.5 text-sm font-semibold">{m.label}</p>
            <p className="text-[11px] text-muted-foreground">{m.desc}</p>
          </div>
        ))}
      </div>

      {/* Sessions */}
      <div data-anim className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden mb-5">
        <div className="flex items-center justify-between p-5 pb-3"><p className="text-sm font-semibold">Sessões de inventário</p><span className="text-xs text-muted-foreground">{inventorySessions.length} sessões</span></div>
        <div className="divide-y divide-border/60">
          {inventorySessions.map((s) => {
            const pct = Math.round((s.scanned / s.expected) * 100);
            return (
              <div key={s.id} className="px-5 py-4 hover:bg-muted/40 transition-colors">
                <div className="flex items-center justify-between">
                  <div><p className="text-sm font-medium">{s.name}</p><p className="text-[11px] text-muted-foreground">{s.scope} · {s.branch} · Resp. {s.responsible}</p></div>
                  <span className={`text-[11px] font-medium px-2 py-0.5 rounded ${statusTone[s.status]}`}>{s.status}</span>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden"><div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} /></div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{s.scanned}/{s.expected} · {pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Divergences */}
      <div data-anim className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
        <div className="flex items-center justify-between p-5 pb-3"><p className="text-sm font-semibold flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-chart-3" /> Divergências & reconciliação</p><span className="text-xs text-muted-foreground">{divergences.length} divergências</span></div>
        <table className="w-full text-sm">
          <thead><tr className="border-y border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
            <th className="px-5 py-2.5 font-medium">Ativo</th><th className="px-4 py-2.5 font-medium">Tipo</th><th className="px-4 py-2.5 font-medium">Severidade</th><th className="px-4 py-2.5 font-medium">Detectada</th><th className="px-4 py-2.5 font-medium text-right">Ação</th>
          </tr></thead>
          <tbody>
            {divergences.map((d) => (
              <tr key={d.id} className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors">
                <td className="px-5 py-3"><p className="font-medium">{d.assetName}</p><p className="text-[11px] text-muted-foreground">{d.assetTag}</p></td>
                <td className="px-4 py-3 text-muted-foreground">{d.type}</td>
                <td className="px-4 py-3"><span className={`text-[11px] font-medium px-2 py-0.5 rounded ${sevTone[d.severity]}`}>{d.severity}</span></td>
                <td className="px-4 py-3 text-muted-foreground">{d.detected}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-1.5">
                    <button className="grid place-items-center h-7 w-7 rounded-lg bg-chart-2/10 text-chart-2 hover:bg-chart-2/20 transition-colors"><CheckCircle2 className="h-3.5 w-3.5" /></button>
                    <button className="grid place-items-center h-7 w-7 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"><XCircle className="h-3.5 w-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
