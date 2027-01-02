'use client';

import Link from 'next/link';
import { Check, ArrowRight, Zap, Building2, Sparkles } from 'lucide-react';
import { useInView } from '@/hooks/use-in-view';
import { SectionHeading } from './section-heading';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Starter',
    icon: Zap,
    price: 'R$ 49',
    period: '/mês',
    desc: 'Para pequenas equipes começando a organizar o inventário.',
    features: ['Até 250 ativos', '1 filial', 'QR Code & etiquetas', 'Relatórios básicos'],
    highlight: false,
  },
  {
    name: 'Business',
    icon: Building2,
    price: 'R$ 149',
    period: '/mês',
    desc: 'Para empresas em crescimento com múltiplas filiais.',
    features: ['Ativos ilimitados', 'Filiais ilimitadas', 'Check-in/check-out', 'Integrações & automações', 'Auditoria & relatórios'],
    highlight: true,
  },
  {
    name: 'Enterprise',
    icon: Sparkles,
    price: 'Sob consulta',
    period: '',
    desc: 'Para grandes operações com requisitos avançados.',
    features: ['SSO/SAML & SCIM', 'API REST & Webhooks', 'Permissões granulares', 'SLA 99,9%', 'Suporte 24/7'],
    highlight: false,
  },
];

export function PricingPreview() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="precos" className="py-20 sm:py-28 bg-background-soft/40 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Preços"
          title="Planos para cada tamanho de operação"
          subtitle="Sem taxas escondidas. Cancele quando quiser. Comece grátis por 14 dias."
        />

        <div ref={ref} className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {plans.map((p, i) => (
            <div
              key={p.name}
              data-anim
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(32px)',
                transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${i * 120}ms`,
              }}
              className={`group relative rounded-2xl border p-7 transition-all duration-300 ${
                p.highlight
                  ? 'border-primary/40 bg-card shadow-float lg:-translate-y-3'
                  : 'border-border bg-card shadow-soft hover:shadow-card hover:-translate-y-1'
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-soft">
                  Mais popular
                </span>
              )}
              <div
                className={`grid place-items-center h-11 w-11 rounded-xl transition-transform group-hover:scale-105 ${
                  p.highlight ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
                }`}
              >
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="text-4xl font-semibold tracking-tight">{p.price}</span>
                {p.period && <span className="mb-1 text-sm text-muted-foreground">{p.period}</span>}
              </div>
              <Button
                asChild
                className={`mt-6 w-full group/btn ${p.highlight ? 'shadow-soft' : ''}`}
                variant={p.highlight ? 'default' : 'outline'}
              >
                <Link href="/precos">
                  Ver detalhes
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                </Link>
              </Button>
              <ul className="mt-7 space-y-3 text-left">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span
                      className={`mt-0.5 grid place-items-center h-4 w-4 rounded-full flex-shrink-0 ${
                        p.highlight ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
                      }`}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Precisa de algo personalizado?{' '}
          <Link href="/contato" className="font-medium text-primary hover:underline">
            Fale com nosso time
          </Link>
        </p>
      </div>
    </section>
  );
}
