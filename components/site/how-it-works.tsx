'use client';

import { Cpu, Building2, ArrowLeftRight, LayoutDashboard } from 'lucide-react';
import { useStaggerReveal } from '@/hooks/use-scroll-reveal';
import { SectionHeading } from './section-heading';

const steps = [
  {
    n: '01',
    icon: Cpu,
    title: 'Cadastrar ativos',
    desc: 'Importe ou cadastre computadores, servidores, redes, licenças e periféricos em minutos.',
  },
  {
    n: '02',
    icon: Building2,
    title: 'Organizar setores',
    desc: 'Estruture filiais, setores e colaboradores para atribuir cada ativo corretamente.',
  },
  {
    n: '03',
    icon: ArrowLeftRight,
    title: 'Gerenciar movimentações',
    desc: 'Faça check-in, check-out e empréstimos com QR Code e etiquetas automaticamente.',
  },
  {
    n: '04',
    icon: LayoutDashboard,
    title: 'Obter controle total',
    desc: 'Acompanhe relatórios, auditorias e alertas em tempo real para decisões rápidas.',
  },
];

export function HowItWorks() {
  const ref = useStaggerReveal<HTMLDivElement>('[data-step]', 120);
  return (
    <section id="como-funciona" className="py-20 sm:py-28 bg-background-soft/40 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Como funciona"
          title="Controle completo em 4 passos"
          subtitle="Do cadastro ao controle total — uma jornada simples para sua equipe."
        />
        <div ref={ref} className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <div
              key={s.n}
              data-step
              className="relative rounded-2xl border border-border/70 bg-card p-6 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="absolute top-5 right-5 text-3xl font-semibold tracking-tight text-muted/70">
                {s.n}
              </span>
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
