'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Sparkles, Send, Copy, AlertTriangle, TrendingUp, Wrench, FileText, DollarSign, Bot } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { aiInsights } from '@/lib/mock-data';

const typeIcon: Record<string, typeof Sparkles> = {
  Duplicidade: Copy, Substituição: TrendingUp, Manutenção: Wrench, Inconsistência: AlertTriangle, Custo: DollarSign, Relatório: FileText,
};
const sevTone: Record<string, string> = {
  info: 'bg-primary/10 text-primary', warning: 'bg-chart-3/15 text-chart-3', critical: 'bg-destructive/10 text-destructive',
};

export default function IAPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Olá! Sou o assistente de IA do InventárioTI. Posso analisar seus ativos, prever substituições, detectar inconsistências e gerar relatórios. Como posso ajudar?' },
  ]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(70), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, []);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages((m) => [...m, { role: 'user', text: userMsg }]);
    setInput('');
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'ai', text: 'Analisei seu inventário: encontrei 1 ativo duplicado, 1 inconsistência de localização e 1 licença expirada ainda cobrando. Gerei um relatório automático disponível em Relatórios. Recomendo agendar manutenção preventiva para o SW-0118.' }]);
    }, 800);
  };

  return (
    <div ref={ref}>
      <PageHeader title="Assistente de IA" description="IA para identificar duplicidades, prever substituições, sugerir manutenções e gerar relatórios" />

      {/* Insights */}
      <div data-anim className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
        {aiInsights.map((i) => {
          const Icon = typeIcon[i.type];
          return (
            <div key={i.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between">
                <div className="grid place-items-center h-10 w-10 rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${sevTone[i.severity]}`}>{i.severity}</span>
              </div>
              <div className="mt-3 flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-primary" /><span className="text-[11px] font-semibold uppercase tracking-wider text-primary">{i.type}</span></div>
              <h3 className="mt-1.5 text-sm font-semibold">{i.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{i.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] text-muted-foreground">Confiança: <span className="font-semibold text-foreground">{i.confidence}%</span></span>
                <button className="text-[11px] text-primary hover:underline">Ver detalhes</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chat */}
      <div data-anim className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
        <div className="flex items-center gap-2 px-5 h-14 border-b border-border glass">
          <div className="grid place-items-center h-9 w-9 rounded-xl bg-primary text-primary-foreground"><Bot className="h-5 w-5" /></div>
          <div><p className="text-sm font-semibold">Assistente IA · InventárioTI</p><p className="text-[11px] text-chart-2 flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-chart-2 animate-pulse" /> Online</p></div>
        </div>
        <div className="p-5 space-y-3 max-h-80 overflow-y-auto">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}>{m.text}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 p-4 border-t border-border">
          <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Pergunte sobre seus ativos…" className="flex-1 rounded-lg border border-border bg-background px-3 h-10 text-sm outline-none focus:border-primary" />
          <button onClick={send} className="grid place-items-center h-10 w-10 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"><Send className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}
