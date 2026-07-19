'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Settings, User, Shield, Bell, Globe, Palette, Building2, Database, Webhook, KeyRound } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';

const sections = [
  { id: 'perfil', label: 'Perfil', icon: User },
  { id: 'seguranca', label: 'Segurança', icon: Shield },
  { id: 'notificacoes', label: 'Notificações', icon: Bell },
  { id: 'aparencia', label: 'Aparência & Marca', icon: Palette },
  { id: 'localizacao', label: 'Localização & Idioma', icon: Globe },
  { id: 'multiempresa', label: 'Multiempresa & Filiais', icon: Building2 },
  { id: 'backup', label: 'Backup & Recuperação', icon: Database },
  { id: 'api', label: 'API & Webhooks', icon: Webhook },
];

export default function ConfiguracoesPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('perfil');
  const [notif, setNotif] = useState({ email: true, push: true, warranty: true, license: true, maintenance: false, whatsapp: true });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current?.querySelectorAll('[data-anim]'), opacity: [0, 1], translateY: [16, 0], duration: 600, delay: anime.stagger(50), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, [active]);

  return (
    <div ref={ref}>
      <PageHeader title="Configurações" description="Gerencie preferências da conta, sistema, empresa e integrações" />
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        <nav data-anim className="lg:col-span-1 rounded-2xl border border-border bg-card p-3 shadow-soft h-fit">
          {sections.map((s) => (
            <button key={s.id} onClick={() => setActive(s.id)} className={`w-full flex items-center gap-2.5 px-3 h-10 rounded-lg text-sm font-medium transition-colors ${active === s.id ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}><s.icon className="h-4 w-4" /> {s.label}</button>
          ))}
        </nav>
        <div data-anim className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 shadow-soft">
          {active === 'perfil' && <div><h3 className="text-base font-semibold">Perfil</h3><div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4"><Field label="Nome" value="Mariana Costa" /><Field label="E-mail" value="mariana@inventarioti.com.br" /><Field label="Cargo" value="Head de TI" /><Field label="Filial" value="São Paulo" /></div></div>}
          {active === 'seguranca' && <div><h3 className="text-base font-semibold">Segurança</h3><div className="mt-4 space-y-4"><ToggleRow label="Autenticação em duas etapas (2FA)" desc="Adicione uma camada extra de segurança" on /><ToggleRow label="SSO via SAML" desc="Login único corporativo" on /><ToggleRow label="Login via Google" desc="OAuth com Google Workspace" on /><ToggleRow label="Login via Microsoft" desc="OAuth com Microsoft 365" on /><ToggleRow label="Auditoria de acessos" desc="Registrar todos os logins" on /></div></div>}
          {active === 'notificacoes' && <div><h3 className="text-base font-semibold">Notificações</h3><div className="mt-4 space-y-4"><ToggleRow label="E-mail" desc="Resumos e alertas por e-mail" on={notif.email} onChange={(v) => setNotif({ ...notif, email: v })} /><ToggleRow label="Push" desc="Notificações no navegador" on={notif.push} onChange={(v) => setNotif({ ...notif, push: v })} /><ToggleRow label="WhatsApp" desc="Alertas críticos via WhatsApp" on={notif.whatsapp} onChange={(v) => setNotif({ ...notif, whatsapp: v })} /><ToggleRow label="Vencimento de garantias" on={notif.warranty} onChange={(v) => setNotif({ ...notif, warranty: v })} /><ToggleRow label="Expiração de licenças" on={notif.license} onChange={(v) => setNotif({ ...notif, license: v })} /><ToggleRow label="Manutenções agendadas" on={notif.maintenance} onChange={(v) => setNotif({ ...notif, maintenance: v })} /></div></div>}
          {active === 'aparencia' && <div><h3 className="text-base font-semibold">Aparência & Identidade visual</h3><p className="mt-2 text-sm text-muted-foreground">Use o alternador de tema no rodapé para alternar entre claro e escuro.</p><div className="mt-4 space-y-4"><ToggleRow label="Tema escuro" desc="Ativar modo escuro por padrão" on={false} /><ToggleRow label="Logo personalizado" desc="Subir logotipo da empresa" on={true} /><div><label className="text-xs font-medium text-muted-foreground">Cor primária da marca</label><div className="mt-2 flex gap-2">{['#0038FF', '#2563eb', '#16a34a', '#dc2626', '#ea580c'].map((c) => <button key={c} className="h-9 w-9 rounded-lg border-2 border-border hover:scale-105 transition-transform" style={{ background: c }} />)}</div></div></div></div>}
          {active === 'localizacao' && <div><h3 className="text-base font-semibold">Localização & Idioma</h3><div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4"><Field label="Idioma" value="Português (Brasil)" /><Field label="Fuso horário" value="America/Sao_Paulo (GMT-3)" /><Field label="Moeda" value="BRL · Real Brasileiro" /><Field label="Formato de data" value="DD/MM/AAAA" /></div><div className="mt-4"><ToggleRow label="Multiidioma" desc="Permitir troca de idioma por usuário" on /></div></div>}
          {active === 'multiempresa' && <div><h3 className="text-base font-semibold">Multiempresa & Multilocalização</h3><div className="mt-4 space-y-4"><ToggleRow label="Multiempresa" desc="Gerenciar múltiplas empresas na mesma conta" on /><ToggleRow label="Multilocalização" desc="Múltiplas filiais com isolamento" on /><div className="rounded-xl border border-border/60 bg-background/60 p-4"><p className="text-xs font-semibold mb-3">Empresas vinculadas</p><div className="space-y-2">{['TechCorp Brasil LTDA', 'TechCorp Internacional'].map((c) => <div key={c} className="flex items-center justify-between text-xs"><span>{c}</span><span className="text-chart-2">Ativa</span></div>)}</div></div></div></div>}
          {active === 'backup' && <div><h3 className="text-base font-semibold">Backup & Recuperação</h3><div className="mt-4 space-y-4"><ToggleRow label="Backup automático" desc="Backup diário dos dados" on /><ToggleRow label="Recuperação point-in-time" desc="Restaurar para qualquer momento nos últimos 30 dias" on /><div className="rounded-xl border border-border/60 bg-background/60 p-4"><p className="text-xs font-semibold mb-2">Último backup</p><p className="text-xs text-muted-foreground">Hoje às 03:00 · 248 MB · Sucesso</p><Button size="sm" variant="outline" className="mt-3">Restaurar backup</Button></div></div></div>}
          {active === 'api' && <div><h3 className="text-base font-semibold">API & Webhooks</h3><div className="mt-4 space-y-4"><div className="rounded-xl border border-border/60 bg-background/60 p-4"><div className="flex items-center gap-2"><KeyRound className="h-4 w-4 text-primary" /><p className="text-xs font-semibold">Chave de API</p></div><p className="mt-2 font-mono text-xs text-muted-foreground break-all">inv_live_sk_8f2a9b7c4d1e6f3a2b8c9d0e1f2a3b4c</p><Button size="sm" variant="outline" className="mt-3">Regenerar chave</Button></div><ToggleRow label="Webhooks" desc="Receber eventos em tempo real" on /><div className="rounded-xl border border-border/60 bg-background/60 p-4"><p className="text-xs font-semibold mb-2">Endpoints de webhook</p><div className="space-y-2 text-xs"><div className="flex items-center justify-between"><span className="font-mono text-muted-foreground truncate">https://api.empresa.com/webhooks/inv</span><span className="text-chart-2">Ativo</span></div></div><Button size="sm" variant="outline" className="mt-3">Adicionar endpoint</Button></div></div></div>}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return <div><label className="text-xs font-medium text-muted-foreground">{label}</label><div className="mt-1.5 rounded-lg border border-border bg-background px-3 h-10 flex items-center text-sm">{value}</div></div>;
}
function ToggleRow({ label, desc, on, onChange }: { label: string; desc?: string; on: boolean; onChange?: (v: boolean) => void }) {
  return <div className="flex items-center justify-between rounded-xl border border-border/60 bg-background/60 p-3.5"><div><p className="text-sm font-medium">{label}</p>{desc && <p className="text-xs text-muted-foreground">{desc}</p>}</div><Switch checked={on} onCheckedChange={onChange} /></div>;
}
