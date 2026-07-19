'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { QrCode, Download, Printer } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { assets } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export default function EtiquetasPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({
      targets: ref.current?.querySelectorAll('[data-label]'),
      opacity: [0, 1],
      scale: [0.9, 1],
      duration: 600,
      delay: anime.stagger(40),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  return (
    <div ref={ref}>
      <PageHeader
        title="Etiquetas & QR Code"
        description="Gere etiquetas escaneáveis para impressão térmica ou comum"
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Printer className="h-4 w-4 mr-1.5" /> Imprimir</Button>
            <Button size="sm" className="shadow-soft"><Download className="h-4 w-4 mr-1.5" /> Exportar PDF</Button>
          </div>
        }
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {assets.map((a) => (
          <div key={a.id} data-label className="rounded-2xl border border-border bg-card p-4 shadow-soft flex flex-col items-center text-center hover:shadow-card transition-all">
            <div className="grid place-items-center h-20 w-20 rounded-xl bg-white border border-border p-2">
              <div className="grid grid-cols-5 gap-px h-full w-full">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div key={i} className={`rounded-sm ${Math.random() > 0.45 ? 'bg-black' : 'bg-transparent'}`} />
                ))}
              </div>
            </div>
            <p className="mt-3 text-xs font-semibold">{a.tag}</p>
            <p className="text-[11px] text-muted-foreground truncate w-full">{a.name}</p>
            <div className="mt-2 flex items-center gap-1 text-[10px] text-primary">
              <QrCode className="h-3 w-3" /> QR pronto
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
