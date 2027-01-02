'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const perks = [
  '14 dias grátis, sem cartão',
  'Implementação em minutos',
  'Suporte humano em português',
  'Cancele quando quiser',
];

export function FinalCTA() {
  return (
    <section id="cta" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card p-8 sm:p-14 shadow-float">
          {/* Decorative */}
          <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)] opacity-50" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 -z-10 h-72 w-[640px] rounded-full bg-primary/20 blur-[120px] opacity-70" />

          <div className="text-center max-w-2xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-balance"
            >
              Comece a controlar seus ativos de TI hoje
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-4 text-base sm:text-lg text-muted-foreground text-pretty"
            >
              Junte-se a milhares de empresas que já organizaram seu inventário de TI com a nossa plataforma.
            </motion.p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button asChild size="lg" className="shadow-float group">
                <Link href="#cta">
                  Criar conta grátis
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-background/60 backdrop-blur">
                <Link href="#demonstracao">Solicitar demonstração</Link>
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
              {perks.map((p) => (
                <li key={p} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-chart-2" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
