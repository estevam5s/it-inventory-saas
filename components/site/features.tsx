'use client';

import {
  Cpu,
  Boxes,
  QrCode,
  Barcode,
  Tag,
  FileBadge2,
  ShieldCheck,
  History,
  LogIn,
  LogOut,
  ArrowLeftRight,
  MapPin,
  Users,
  Building2,
  BarChart3,
  LayoutDashboard,
  Bell,
  Wrench,
  ClipboardCheck,
} from 'lucide-react';
import { useStaggerReveal } from '@/hooks/use-scroll-reveal';
import { SectionHeading } from './section-heading';

const features = [
  { icon: Cpu, title: 'Cadastro de ativos', desc: 'Computadores, servidores, redes e periféricos.' },
  { icon: Boxes, title: 'Inventário automatizado', desc: 'Importação em massa e atualização rápida.' },
  { icon: QrCode, title: 'QR Code', desc: 'Gere etiquetas escaneáveis para cada ativo.' },
  { icon: Barcode, title: 'Código de barras', desc: 'Leitura via câmera ou leitor USB.' },
  { icon: Tag, title: 'Etiquetas', desc: 'Modelos prontos para impressão térmica.' },
  { icon: FileBadge2, title: 'Gestão de licenças', desc: 'Controle de chaves, assinaturas e conformidade.' },
  { icon: ShieldCheck, title: 'Garantias', desc: 'Acompanhe vigência e vencimentos.' },
  { icon: History, title: 'Histórico', desc: 'Linha do tempo completa de cada ativo.' },
  { icon: LogIn, title: 'Check-in', desc: 'Registro de devolução e disponibilidade.' },
  { icon: LogOut, title: 'Check-out', desc: 'Atribuição a colaboradores e setores.' },
  { icon: ArrowLeftRight, title: 'Empréstimos', desc: 'Controle de empréstimos entre filiais.' },
  { icon: MapPin, title: 'Localização', desc: 'Saiba onde cada ativo está a qualquer momento.' },
  { icon: Users, title: 'Colaboradores', desc: 'Vincule ativos a pessoas e cargos.' },
  { icon: Building2, title: 'Filiais', desc: 'Multi-filial com isolamento por unidade.' },
  { icon: BarChart3, title: 'Relatórios', desc: 'Exportação em PDF, CSV e Excel.' },
  { icon: LayoutDashboard, title: 'Dashboard', desc: 'Métricas em tempo real da operação.' },
  { icon: Bell, title: 'Alertas', desc: 'Notificações de garantias e manutenções.' },
  { icon: Wrench, title: 'Manutenções', desc: 'Ordens de serviço integradas ao ativo.' },
  { icon: ClipboardCheck, title: 'Auditorias', desc: 'Trilhas de auditoria e conformidade.' },
];

export function Features() {
  const ref = useStaggerReveal<HTMLDivElement>('[data-feature]', 45);
  return (
    <section id="recursos" className="py-20 sm:py-28 bg-background-soft/40 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Recursos"
          title="Uma plataforma completa para inventário de TI"
          subtitle="Do cadastro à auditoria — tudo integrado para sua equipe trabalhar com eficiência."
        />
        <div
          ref={ref}
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {features.map((f) => (
            <article
              key={f.title}
              data-feature
              className="group rounded-xl border border-border/70 bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 hover:border-primary/30 transition-all duration-300"
            >
              <div className="grid place-items-center h-10 w-10 rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-105">
                <f.icon className="h-[18px] w-[18px]" />
              </div>
              <h3 className="mt-3.5 text-sm font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-1 text-[13px] text-muted-foreground leading-relaxed">{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
