'use client';

import { useStaggerReveal } from '@/hooks/use-scroll-reveal';
import { SectionHeading } from './section-heading';
import {
  ShieldCheck,
  Webhook,
  KeyRound,
  Workflow,
  Bell,
  Lock,
  Users,
  RefreshCw,
} from 'lucide-react';

const advanced = [
  { icon: Webhook, title: 'API REST & Webhooks', desc: 'Integre com qualquer sistema via API documentada e eventos em tempo real.' },
  { icon: Workflow, title: 'Automações', desc: 'Regras automáticas para alertas, atribuições e movimentações recorrentes.' },
  { icon: KeyRound, title: 'SSO & SCIM', desc: 'Login único com SAML, provisionamento de usuários via SCIM.' },
  { icon: Lock, title: 'Permissões granulares', desc: 'Controle de acesso por perfil, filial e setor com auditoria.' },
  { icon: RefreshCw, title: 'Importação em massa', desc: 'Importe planilhas, integre com AD e sincronize estoques.' },
  { icon: Users, title: 'Multi-filial', desc: 'Gerencie múltiplas unidades com isolamento e relatórios consolidados.' },
  { icon: Bell, title: 'Alertas inteligentes', desc: 'Notificações preditivas para garantias, licenças e manutenções.' },
  { icon: ShieldCheck, title: 'Conformidade & LGPD', desc: 'Trilhas de auditoria, exportação para conformidade e LGPD.' },
];

export function AdvancedFeatures() {
  const ref = useStaggerReveal<HTMLDivElement>('[data-adv]', 60);
  return (
    <section id="recursos-avancados" className="py-20 sm:py-28 bg-background-soft/40 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Recursos avançados"
          title="Recursos premium para operações exigentes"
          subtitle="Para empresas com centenas ou milhares de ativos que precisam de escala e segurança."
        />
        <div ref={ref} className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {advanced.map((a) => (
            <article
              key={a.title}
              data-adv
              className="group rounded-2xl border border-border/70 bg-card p-6 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-105">
                <a.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold tracking-tight">{a.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
