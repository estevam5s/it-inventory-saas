'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Plus, Zap, Bell, Mail, MessageCircle, Workflow } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { automations, alerts } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

export default function AutomacoesPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<'automacoes' | 'notificacoes'>('automacoes');
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(60), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, [tab]);

  return (
    <div ref={ref}>
      <PageHeader title="Automações & Notificações" description="Fluxos automatizados, regras de negócio e centro de notificações"
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Nova automação</Button>} />
      <div className="flex gap-1 mb-5 rounded-xl border border-border bg-card p-1 w-fit">
        {([['automacoes','Automações'],['notificacoes','Centro de notificações']] as const).map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab===k?'bg-primary text-primary-foreground shadow-soft':'text-muted-foreground hover:text-foreground'}`}>{l}</button>
        ))}
      </div>

      {tab === 'automacoes' && (
        <div data-anim className="space-y-3">
          {automations.map((a) => (
            <div key={a.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card transition-all flex items-center gap-4">
              <div className={`grid place-items-center h-11 w-11 rounded-xl ${a.enabled ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}><Workflow className="h-5 w-5" /></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold">{a.name}</p>
                <p className="text-xs text-muted-foreground">Gatilho: {a.trigger} → Ação: {a.action}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">Última execução: {a.lastRun}</p>
              </div>
              <Switch defaultChecked={a.enabled} />
            </div>
          ))}
        </div>
      )}

      {tab === 'notificacoes' && (
        <div data-anim>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {[{ icon: Mail, label: 'E-mail', on: true }, { icon: MessageCircle, label: 'WhatsApp', on: true }, { icon: Bell, label: 'Push', on: false }].map((c) => (
              <div key={c.label} className="rounded-2xl border border-border bg-card p-4 shadow-soft flex items-center gap-3">
                <div className="grid place-items-center h-10 w-10 rounded-xl bg-primary/10 text-primary"><c.icon className="h-5 w-5" /></div>
                <div className="flex-1"><p className="text-sm font-semibold">{c.label}</p><p className="text-[11px] text-muted-foreground">{c.on ? 'Ativo' : 'Inativo'}</p></div>
                <Switch defaultChecked={c.on} />
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
            <div className="p-5 pb-3"><p className="text-sm font-semibold">Centro de notificações</p></div>
            <div className="divide-y divide-border/60">
              {alerts.map((a) => (
                <div key={a.id} className="flex items-center gap-3 px-5 py-3 hover:bg-muted/40 transition-colors">
                  <span className={`h-2 w-2 rounded-full ${a.level === 'critical' ? 'bg-destructive' : a.level === 'warning' ? 'bg-chart-3' : 'bg-primary'}`} />
                  <div className="flex-1"><p className="text-xs font-medium">{a.title}</p><p className="text-[11px] text-muted-foreground">{a.category} · {a.date}</p></div>
                  <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded ${a.level === 'critical' ? 'bg-destructive/10 text-destructive' : a.level === 'warning' ? 'bg-chart-3/15 text-chart-3' : 'bg-primary/10 text-primary'}`}>{a.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
