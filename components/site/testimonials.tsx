'use client';

import { Star, Quote } from 'lucide-react';
import { useStaggerReveal } from '@/hooks/use-scroll-reveal';
import { SectionHeading } from './section-heading';

const testimonials = [
  {
    quote:
      'Reduzimos perdas em 38% no primeiro ano. A visibilidade sobre cada ativo mudou completamente a operação de TI.',
    name: 'Mariana Costa',
    role: 'Head de TI',
    company: 'Nimbus',
    initials: 'MC',
    metric: '38%',
    metricLabel: 'menos perdas',
    color: 'from-blue-500/15 to-blue-500/5',
    accent: 'text-blue-500',
  },
  {
    quote:
      'As auditorias que levavam dias agora são feitas em horas. Os relatórios são prontos e exportáveis.',
    name: 'Rafael Andrade',
    role: 'Gerente de TI',
    company: 'Quanta',
    initials: 'RA',
    metric: '8h→2h',
    metricLabel: 'auditorias',
    color: 'from-emerald-500/15 to-emerald-500/5',
    accent: 'text-emerald-500',
  },
  {
    quote:
      'Controlamos 4 filiais em uma única plataforma. O check-in/check-out com QR Code eliminou planilhas.',
    name: 'Beatriz Lima',
    role: 'Coordenadora de TI',
    company: 'Helix',
    initials: 'BL',
    metric: '4 filiais',
    metricLabel: 'unificadas',
    color: 'from-amber-500/15 to-amber-500/5',
    accent: 'text-amber-500',
  },
  {
    quote:
      'A gestão de licenças nos poupou de renovações automáticas indesejadas. Economia real no fim do mês.',
    name: 'Diego Martins',
    role: 'CIO',
    company: 'Vertex',
    initials: 'DM',
    metric: 'R$ 92k',
    metricLabel: 'economizados',
    color: 'from-rose-500/15 to-rose-500/5',
    accent: 'text-rose-500',
  },
  {
    quote:
      'Implementamos em uma semana. A equipe de suporte adotou sem treinamento — a interface é intuitiva.',
    name: 'Camila Rocha',
    role: 'Diretora de TI',
    company: 'Orbital',
    initials: 'CR',
    metric: '7 dias',
    metricLabel: 'go-live',
    color: 'from-violet-500/15 to-violet-500/5',
    accent: 'text-violet-500',
  },
  {
    quote:
      'O dashboard em tempo real virou nossa rotina. Decisões sobre compra e manutenção ficaram evidentes.',
    name: 'Thiago Nunes',
    role: 'Gerente de Infra',
    company: 'Stratus',
    initials: 'TN',
    metric: '99,9%',
    metricLabel: 'uptime',
    color: 'from-cyan-500/15 to-cyan-500/5',
    accent: 'text-cyan-500',
  },
];

export function Testimonials() {
  const ref = useStaggerReveal<HTMLDivElement>('[data-test]', 90);
  return (
    <section id="depoimentos" className="py-20 sm:py-28 bg-background relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] opacity-40" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Equipes de TI confiam no InventárioTI"
          subtitle="Histórias reais de empresas que transformaram a gestão de seus ativos."
        />
        <div ref={ref} className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              data-test
              className="group relative flex flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${t.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="flex items-start justify-between">
                <div className="flex gap-0.5 text-chart-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <Quote className="h-7 w-7 text-primary/15 group-hover:text-primary/30 transition-colors" />
              </div>
              <blockquote className="mt-4 text-sm text-foreground/90 leading-relaxed text-pretty flex-1">
                “{t.quote}”
              </blockquote>
              <div className="mt-5 flex items-center gap-4 pt-4 border-t border-border/60">
                <div className={`grid place-items-center h-11 w-11 rounded-full bg-gradient-to-br ${t.color} ${t.accent} text-sm font-semibold border border-border/60`}>
                  {t.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{t.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{t.role} · {t.company}</p>
                </div>
                <div className="text-right">
                  <p className={`text-base font-bold ${t.accent}`}>{t.metric}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{t.metricLabel}</p>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
