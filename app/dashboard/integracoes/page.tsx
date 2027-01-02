'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { Plus, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { FaMicrosoft, FaGoogle, FaSlack, FaJira, FaAws } from 'react-icons/fa';
import { SiOkta } from 'react-icons/si';
import { LucideIcon, MessageSquare, Cloud } from 'lucide-react';
import { Button } from '@/components/ui/button';

const integrations = [
  { Icon: FaMicrosoft, name: 'Microsoft 365', color: 'text-[#5E5E5E]', connected: true, desc: 'Sincroniza usuários e licenças' },
  { Icon: FaGoogle, name: 'Google Workspace', color: 'text-[#4285F4]', connected: true, desc: 'SSO e diretório de usuários' },
  { Icon: FaSlack, name: 'Slack', color: 'text-[#4A154B]', connected: true, desc: 'Notificações de alertas' },
  { Icon: MessageSquare as LucideIcon, name: 'Teams', color: 'text-[#5059C9]', connected: false, desc: 'Notificações e mensagens' },
  { Icon: FaJira, name: 'Jira', color: 'text-[#0052CC]', connected: true, desc: 'OS de manutenção sincronizadas' },
  { Icon: Cloud as LucideIcon, name: 'Azure', color: 'text-[#0078D4]', connected: false, desc: 'Inventário de VMs e recursos' },
  { Icon: FaAws, name: 'AWS', color: 'text-[#FF9900]', connected: false, desc: 'Inventário de instâncias EC2' },
  { Icon: SiOkta, name: 'Okta', color: 'text-[#007DC5]', connected: true, desc: 'SSO e SCIM' },
];

export default function IntegracoesPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({
      targets: ref.current?.querySelectorAll('[data-card]'),
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 700,
      delay: anime.stagger(70),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  return (
    <div ref={ref}>
      <PageHeader
        title="Integrações"
        description="Conecte o InventárioTI com suas ferramentas"
        action={<Button size="sm" className="shadow-soft"><Plus className="h-4 w-4 mr-1.5" /> Nova integração</Button>}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {integrations.map((i) => (
          <div key={i.name} data-card className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all">
            <div className="flex items-center justify-between">
              <i.Icon className={`h-9 w-9 ${i.color}`} />
              {i.connected ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-chart-2">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Conectado
                </span>
              ) : (
                <Button variant="outline" size="sm" className="h-7 text-xs">Conectar</Button>
              )}
            </div>
            <h3 className="mt-3 text-sm font-semibold">{i.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{i.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
