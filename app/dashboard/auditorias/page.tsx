'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { Shield, KeyRound, Users, ScrollText, Download } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { systemUsers, systemLogs } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

const actionTone: Record<string, string> = {
  CREATE: 'bg-chart-2/10 text-chart-2', UPDATE: 'bg-primary/10 text-primary', DELETE: 'bg-destructive/10 text-destructive',
  LOGIN: 'bg-chart-4/10 text-chart-4', EXPORT: 'bg-chart-3/15 text-chart-3',
};
const roleTone: Record<string, string> = {
  'Administrador': 'bg-primary/10 text-primary', 'Gestor': 'bg-chart-4/10 text-chart-4',
  'Analista': 'bg-chart-2/10 text-chart-2', 'Somente leitura': 'bg-muted text-muted-foreground',
};

export default function AuditoriaPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [20, 0], duration: 700, delay: anime.stagger(40), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, []);

  return (
    <div ref={ref}>
      <PageHeader title="Auditoria & Logs" description="Logs do sistema, histórico de alterações, usuários e permissões"
        action={<Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1.5" /> Exportar trilha</Button>} />

      {/* Stats */}
      <div data-anim className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {[{ label: 'Usuários ativos', value: '4', icon: Users, tone: 'text-primary bg-primary/10' },
          { label: 'Com 2FA', value: '3', icon: KeyRound, tone: 'text-chart-2 bg-chart-2/10' },
          { label: 'Logs hoje', value: '128', icon: ScrollText, tone: 'text-chart-4 bg-chart-4/10' },
          { label: 'Permissões', value: '4 cargos', icon: Shield, tone: 'text-chart-3 bg-chart-3/15' }].map((k) => (
          <div key={k.label} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className={`grid place-items-center h-10 w-10 rounded-xl ${k.tone}`}><k.icon className="h-5 w-5" /></div>
            <p className="mt-3 text-xl font-semibold">{k.value}</p><p className="text-xs text-muted-foreground">{k.label}</p>
          </div>
        ))}
      </div>

      {/* Users */}
      <div data-anim className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden overflow-x-auto mb-5">
        <div className="p-5 pb-3"><p className="text-sm font-semibold">Usuários & permissões</p></div>
        <table className="w-full text-sm min-w-[760px]">
          <thead><tr className="border-y border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
            <th className="px-4 py-2.5 font-medium">Usuário</th><th className="px-4 py-2.5 font-medium">Cargo</th><th className="px-4 py-2.5 font-medium">Equipe</th><th className="px-4 py-2.5 font-medium">2FA</th><th className="px-4 py-2.5 font-medium">Último login</th><th className="px-4 py-2.5 font-medium">Status</th>
          </tr></thead>
          <tbody>
            {systemUsers.map((u) => (
              <tr key={u.id} className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors">
                <td className="px-4 py-3"><div className="flex items-center gap-2"><div className="grid place-items-center h-8 w-8 rounded-full bg-primary/15 text-primary text-[10px] font-semibold">{u.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}</div><div><p className="font-medium">{u.name}</p><p className="text-[11px] text-muted-foreground">{u.email}</p></div></div></td>
                <td className="px-4 py-3"><span className={`text-[11px] font-medium px-2 py-0.5 rounded ${roleTone[u.role]}`}>{u.role}</span></td>
                <td className="px-4 py-3 text-muted-foreground">{u.team}</td>
                <td className="px-4 py-3"><Switch defaultChecked={u.twoFA} /></td>
                <td className="px-4 py-3 text-[11px] text-muted-foreground">{u.lastLogin}</td>
                <td className="px-4 py-3"><span className={`text-[11px] font-medium ${u.status === 'Ativo' ? 'text-chart-2' : 'text-muted-foreground'}`}>{u.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Logs */}
      <div data-anim className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden overflow-x-auto">
        <div className="p-5 pb-3"><p className="text-sm font-semibold">Logs do sistema</p></div>
        <table className="w-full text-sm min-w-[720px]">
          <thead><tr className="border-y border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
            <th className="px-4 py-2.5 font-medium">Ação</th><th className="px-4 py-2.5 font-medium">Entidade</th><th className="px-4 py-2.5 font-medium">Usuário</th><th className="px-4 py-2.5 font-medium">IP</th><th className="px-4 py-2.5 font-medium">Timestamp</th>
          </tr></thead>
          <tbody>
            {systemLogs.map((l) => (
              <tr key={l.id} className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors">
                <td className="px-4 py-3"><span className={`text-[11px] font-bold px-2 py-0.5 rounded font-mono ${actionTone[l.action]}`}>{l.action}</span></td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{l.entity}</td>
                <td className="px-4 py-3 text-muted-foreground">{l.user}</td>
                <td className="px-4 py-3 text-[11px] text-muted-foreground">{l.ip}</td>
                <td className="px-4 py-3 text-[11px] text-muted-foreground">{l.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
