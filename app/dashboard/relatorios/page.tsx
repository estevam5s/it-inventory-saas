'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { FileText, Download, BarChart3, PieChart, TrendingUp, Activity, FileSpreadsheet, FileDown } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Button } from '@/components/ui/button';

const reports = [
  { title: 'Inventário completo', desc: 'Todos os ativos com localização e responsável', icon: FileText, formats: ['PDF', 'Excel', 'CSV'] },
  { title: 'Movimentações do período', desc: 'Check-ins, check-outs e transferências', icon: Activity, formats: ['PDF', 'Excel'] },
  { title: 'Conformidade de licenças', desc: 'Assentos, vencimentos e status', icon: PieChart, formats: ['PDF', 'CSV'] },
  { title: 'Custos e depreciação', desc: 'Análise financeira por categoria e filial', icon: TrendingUp, formats: ['PDF', 'Excel'] },
  { title: 'Auditoria de garantias', desc: 'Vencimentos próximos e expirados', icon: BarChart3, formats: ['PDF'] },
  { title: 'Relatório de manutenções', desc: 'OS preventivas e corretivas com custos', icon: Activity, formats: ['PDF', 'Excel'] },
  { title: 'Por categoria', desc: 'Distribuição e valor por categoria', icon: PieChart, formats: ['PDF', 'Excel', 'CSV'] },
  { title: 'Por departamento', desc: 'Ativos e custos por departamento', icon: BarChart3, formats: ['PDF', 'Excel'] },
  { title: 'Por colaborador', desc: 'Ativos atribuídos por pessoa', icon: FileText, formats: ['PDF', 'CSV'] },
  { title: 'Por filial', desc: 'Distribuição e custos por unidade', icon: BarChart3, formats: ['PDF', 'Excel'] },
  { title: 'Auditoria de usuários', desc: 'Logins, permissões e acessos', icon: FileText, formats: ['PDF'] },
  { title: 'Relatório financeiro', desc: 'Investimento, ROI e depreciação', icon: TrendingUp, formats: ['PDF', 'Excel'] },
];

export default function RelatoriosPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(50), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, []);

  return (
    <div ref={ref}>
      <PageHeader title="Relatórios" description="Gere e exporte relatórios detalhados em PDF, Excel e CSV"
        action={<Button size="sm" className="shadow-soft"><Download className="h-4 w-4 mr-1.5" /> Exportar tudo</Button>} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((r) => (
          <div key={r.title} data-anim className="group rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 hover:border-primary/30 transition-all cursor-pointer">
            <div className="flex items-center justify-between">
              <div className="grid place-items-center h-10 w-10 rounded-xl bg-primary/10 text-primary"><r.icon className="h-5 w-5" /></div>
              <Download className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <h3 className="mt-3 text-sm font-semibold">{r.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{r.desc}</p>
            <div className="mt-3 flex gap-1.5">
              {r.formats.map((f) => (
                <span key={f} className="text-[10px] font-medium px-1.5 py-0.5 rounded border border-border text-muted-foreground">{f}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
