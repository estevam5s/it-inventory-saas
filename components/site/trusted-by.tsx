'use client';

import { useStaggerReveal } from '@/hooks/use-scroll-reveal';

const logos = [
  'Nimbus',
  'Quanta',
  'Helix',
  'Vertex',
  'Orbital',
  'Stratus',
  'Cobalt',
  'Lumen',
];

export function TrustedBy() {
  const ref = useStaggerReveal<HTMLDivElement>('[data-logo]', 60);

  return (
    <section className="py-14 sm:py-16 border-y border-border/60 bg-background-soft/40">
      <div ref={ref} className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Empresas que confiam no InventárioTI
        </p>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-x-6 gap-y-8 items-center">
          {logos.map((name) => (
            <div
              key={name}
              data-logo
              className="flex items-center justify-center"
            >
              <span className="text-lg font-semibold tracking-tight text-muted-foreground/70 hover:text-foreground transition-colors">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
