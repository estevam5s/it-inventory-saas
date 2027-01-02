'use client';

import {
  Boxes,
  History,
  MapPin,
  FileCheck2,
  ShieldCheck,
  BadgePercent,
  Layers,
} from 'lucide-react';
import { useStaggerReveal } from '@/hooks/use-scroll-reveal';
import { SectionHeading } from './section-heading';

const benefits = [
  {
    icon: Boxes,
    title: 'Controle total dos ativos',
    desc: 'Centralize computadores, servidores, redes, licenças e periféricos em uma única base.',
  },
  {
    icon: History,
    title: 'Histórico completo',
    desc: 'Cada movimentação, manutenção e transferência fica registrada com auditoria.',
  },
  {
    icon: MapPin,
    title: 'Localização rápida',
    desc: 'Saiba onde cada ativo está, em qual filial, setor ou com qual colaborador.',
  },
  {
    icon: BadgePercent,
    title: 'Gestão de licenças',
    desc: 'Controle renovações, expirações e conformidade de software sem surpresas.',
  },
  {
    icon: FileCheck2,
    title: 'Auditorias simplificadas',
    desc: 'Relatórios prontos e exportáveis para auditorias internas e externas.',
  },
  {
    icon: ShieldCheck,
    title: 'Redução de perdas',
    desc: 'Alertas e check-in/check-out evitam extravios e perdas patrimoniais.',
  },
  {
    icon: Layers,
    title: 'Organização patrimonial',
    desc: 'Etiquetas, QR Codes e numeração automática para inventário organizado.',
  },
];

export function Benefits() {
  const ref = useStaggerReveal<HTMLDivElement>('[data-card]', 70);
  return (
    <section id="beneficios" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Benefícios"
          title="Tudo o que sua operação de TI precisa"
          subtitle="Reduza custos, elimine perdas e ganhe visibilidade completa sobre cada ativo da empresa."
        />
        <div
          ref={ref}
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {benefits.map((b) => (
            <article
              key={b.title}
              data-card
              className="group rounded-2xl border border-border/70 bg-card p-6 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-105">
                <b.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold tracking-tight">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
