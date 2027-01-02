'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { Check, ArrowRight, Sparkles, Building2, Zap } from 'lucide-react';
import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { Button } from '@/components/ui/button';
import { useInView } from '@/hooks/use-in-view';

type Billing = 'mensal' | 'anual';

const plans = [
  {
    name: 'Starter',
    icon: Zap,
    desc: 'Para pequenas equipes começando a organizar o inventário.',
    monthly: 49,
    yearly: 39,
    features: [
      'Até 250 ativos',
      'Usuários ilimitados',
      '1 filial',
      'QR Code & etiquetas',
      'Relatórios básicos',
      'Suporte por e-mail',
    ],
    cta: 'Começar grátis',
    highlight: false,
  },
  {
    name: 'Business',
    icon: Building2,
    desc: 'Para empresas em crescimento com múltiplas filiais.',
    monthly: 149,
    yearly: 119,
    features: [
      'Ativos ilimitados',
      'Usuários ilimitados',
      'Filiais ilimitadas',
      'Check-in/check-out & empréstimos',
      'Relatórios avançados & auditoria',
      'Integrações (Microsoft, Google, Slack)',
      'Alertas & automações',
      'Suporte prioritário',
    ],
    cta: 'Testar 14 dias',
    highlight: true,
  },
  {
    name: 'Enterprise',
    icon: Sparkles,
    desc: 'Para grandes operações com requisitos avançados.',
    monthly: null,
    yearly: null,
    features: [
      'Tudo do Business',
      'SSO/SAML & SCIM',
      'API REST & Webhooks',
      'Permissões granulares',
      'SLA 99,9% garantido',
      'Onboarding dedicado',
      'Gerente de conta',
      'Suporte 24/7',
    ],
    cta: 'Falar com vendas',
    highlight: false,
  },
];

export default function PrecosPage() {
  const [billing, setBilling] = useState<Billing>('mensal');
  const { ref, inView } = useInView<HTMLDivElement>();
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const cards = cardsRef.current?.querySelectorAll<HTMLElement>('[data-plan]');
    if (cards) {
      anime({
        targets: cards,
        opacity: [0, 1],
        translateY: [40, 0],
        rotateX: [12, 0],
        duration: 900,
        delay: anime.stagger(120),
        easing: 'cubicBezier(0.16, 1, 0.3, 1)',
      });
    }
  }, [inView]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)] opacity-50" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-[400px] w-[700px] rounded-full bg-primary/15 blur-[130px]" />

        <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Preços
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-balance">
            Planos para cada tamanho de operação
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Sem taxas escondidas. Cancele quando quiser. Comece grátis por 14 dias.
          </p>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center rounded-full border border-border bg-card p-1 shadow-soft">
            {(['mensal', 'anual'] as Billing[]).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  billing === b
                    ? 'bg-primary text-primary-foreground shadow-soft'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {b === 'mensal' ? 'Mensal' : 'Anual'}
                {b === 'anual' && (
                  <span className="ml-1.5 text-[10px] font-bold uppercase text-chart-2">
                    -20%
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Plans */}
          <div ref={cardsRef} className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {plans.map((p) => (
              <PlanCard key={p.name} plan={p} billing={billing} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

function PlanCard({
  plan,
  billing,
}: {
  plan: (typeof plans)[number];
  billing: Billing;
}) {
  const price = billing === 'mensal' ? plan.monthly : plan.yearly;
  const [hover, setHover] = useState(false);

  return (
    <div
      data-plan
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`group relative rounded-2xl border p-7 transition-all duration-300 ${
        plan.highlight
          ? 'border-primary/40 bg-card shadow-float lg:-translate-y-3'
          : 'border-border bg-card shadow-soft hover:shadow-card hover:-translate-y-1'
      }`}
      style={{
        transform: hover && plan.highlight ? 'translateY(-12px)' : undefined,
      }}
    >
      {plan.highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-soft">
          Mais popular
        </span>
      )}

      <div
        className={`grid place-items-center h-11 w-11 rounded-xl transition-transform group-hover:scale-105 ${
          plan.highlight ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
        }`}
      >
        <plan.icon className="h-5 w-5" />
      </div>

      <h3 className="mt-4 text-lg font-semibold tracking-tight">{plan.name}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{plan.desc}</p>

      <div className="mt-6 flex items-end gap-1">
        {price === null ? (
          <span className="text-3xl font-semibold tracking-tight">Sob consulta</span>
        ) : (
          <>
            <span className="text-4xl font-semibold tracking-tight">R$ {price}</span>
            <span className="mb-1 text-sm text-muted-foreground">/mês</span>
          </>
        )}
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {billing === 'anual' && price !== null ? 'Cobrado anualmente' : '\u00A0'}
      </p>

      <Button
        asChild
        className={`mt-6 w-full group/btn ${
          plan.highlight ? 'shadow-soft' : ''
        }`}
        variant={plan.highlight ? 'default' : 'outline'}
      >
        <a href="/login">
          {plan.cta}
          <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
        </a>
      </Button>

      <ul className="mt-7 space-y-3 text-left">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <span
              className={`mt-0.5 grid place-items-center h-4 w-4 rounded-full flex-shrink-0 ${
                plan.highlight ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
              }`}
            >
              <Check className="h-3 w-3" />
            </span>
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
