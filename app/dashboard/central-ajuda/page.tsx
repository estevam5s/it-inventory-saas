'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Plus, BookOpen, Ticket, Search, Headphones, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { supportTickets, knowledgeBase } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const prioTone: Record<string, string> = {
  'Baixa': 'bg-chart-2/10 text-chart-2', 'Média': 'bg-chart-4/10 text-chart-4',
  'Alta': 'bg-chart-3/15 text-chart-3', 'Crítica': 'bg-destructive/10 text-destructive',
};
const statusTone: Record<string, string> = {
  'Aberto': 'bg-primary/10 text-primary', 'Em andamento': 'bg-chart-3/15 text-chart-3',
  'Resolvido': 'bg-chart-2/10 text-chart-2', 'Fechado': 'bg-muted text-muted-foreground',
};

export default function CentralAjudaPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<'tickets' | 'base' | 'ia'>('tickets');
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(50), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, [tab]);

  return (
    <div ref={ref}>
      <PageHeader title="Central de Ajuda" description="Tickets de suporte, base de conhecimento e assistente IA"
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Novo ticket</Button>} />
      <div className="flex gap-1 mb-5 rounded-xl border border-border bg-card p-1 w-fit">
        {([['tickets','Tickets'],['base','Base de conhecimento'],['ia','Assistente IA']] as const).map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab===k?'bg-primary text-primary-foreground shadow-soft':'text-muted-foreground hover:text-foreground'}`}>{l}</button>
        ))}
      </div>

      {tab === 'tickets' && (
        <div data-anim className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead><tr className="border-b border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-medium">Código</th><th className="px-4 py-3 font-medium">Assunto</th><th className="px-4 py-3 font-medium">Solicitante</th><th className="px-4 py-3 font-medium">Prioridade</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium">Data</th>
            </tr></thead>
            <tbody>
              {supportTickets.map((t) => (
                <tr key={t.id} className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs">{t.code}</td>
                  <td className="px-4 py-3 font-medium">{t.subject}</td>
                  <td className="px-4 py-3 text-muted-foreground">{t.requester}</td>
                  <td className="px-4 py-3"><span className={`text-[11px] font-medium px-2 py-0.5 rounded ${prioTone[t.priority]}`}>{t.priority}</span></td>
                  <td className="px-4 py-3"><span className={`text-[11px] font-medium px-2 py-0.5 rounded ${statusTone[t.status]}`}>{t.status}</span></td>
                  <td className="px-4 py-3 text-[11px] text-muted-foreground">{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'base' && (
        <div data-anim className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {knowledgeBase.map((a) => (
            <div key={a.id} className="group rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 hover:border-primary/30 transition-all cursor-pointer">
              <div className="grid place-items-center h-10 w-10 rounded-xl bg-primary/10 text-primary"><BookOpen className="h-5 w-5" /></div>
              <h3 className="mt-3 text-sm font-semibold">{a.title}</h3>
              <p className="text-xs text-muted-foreground">{a.category} · {a.views} visualizações</p>
              <p className="mt-2 text-[11px] text-muted-foreground">Atualizado em {a.updated}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'ia' && (
        <div data-anim className="rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-6 text-center">
          <div className="grid place-items-center h-14 w-14 rounded-2xl bg-primary text-primary-foreground mx-auto"><Sparkles className="h-7 w-7" /></div>
          <p className="mt-4 text-sm font-semibold">Assistente IA da Central de Ajuda</p>
          <p className="mt-1 text-xs text-muted-foreground max-w-md mx-auto">Tire dúvidas sobre o InventárioTI, encontre artigos e obtenha respostas instantâneas sobre seus ativos.</p>
          <Button size="sm" className="mt-4 shadow-soft"><Headphones className="h-4 w-4 mr-1.5" /> Conversar com a IA</Button>
        </div>
      )}
    </div>
  );
}
