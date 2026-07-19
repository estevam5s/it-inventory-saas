'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { ScanLine, LogIn, LogOut, QrCode } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { assets } from '@/lib/mock-data';

export default function CheckInOutPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({
      targets: ref.current?.querySelectorAll('[data-card]'),
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 700,
      delay: anime.stagger(100),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  const available = assets.filter((a) => a.status === 'Disponível');
  const inUse = assets.filter((a) => a.status === 'Em uso').slice(0, 6);

  return (
    <div ref={ref}>
      <PageHeader
        title="Check-in / Check-out"
        description="Registre entradas e saídas de ativos com QR Code ou busca manual"
      />

      {/* Scanner card */}
      <div data-card className="rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-6 mb-6 flex flex-col sm:flex-row items-center gap-5">
        <div className="grid place-items-center h-16 w-16 rounded-2xl bg-primary text-primary-foreground shadow-soft">
          <QrCode className="h-8 w-8" />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <p className="text-sm font-semibold">Escanear QR Code do ativo</p>
          <p className="text-xs text-muted-foreground">Aponte a câmera para a etiqueta ou digite a tag manualmente</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 h-10 w-full sm:w-56">
          <ScanLine className="h-4 w-4 text-muted-foreground" />
          <input placeholder="Ex: NB-00231" className="flex-1 bg-transparent outline-none text-sm" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div data-card className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold flex items-center gap-2"><LogOut className="h-4 w-4 text-chart-2" /> Check-out rápidos</p>
            <span className="text-xs text-muted-foreground">{available.length} disponíveis</span>
          </div>
          <div className="space-y-2">
            {available.map((a) => (
              <div key={a.id} className="flex items-center justify-between rounded-lg border border-border/60 bg-background/60 px-3 py-2.5 hover:border-primary/30 transition-colors">
                <div>
                  <p className="text-xs font-medium">{a.name}</p>
                  <p className="text-[11px] text-muted-foreground">{a.tag}</p>
                </div>
                <button className="text-[11px] font-medium text-chart-2 hover:underline">Check-out</button>
              </div>
            ))}
          </div>
        </div>

        <div data-card className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold flex items-center gap-2"><LogIn className="h-4 w-4 text-primary" /> Em uso · check-in</p>
            <span className="text-xs text-muted-foreground">{inUse.length} ativos</span>
          </div>
          <div className="space-y-2">
            {inUse.map((a) => (
              <div key={a.id} className="flex items-center justify-between rounded-lg border border-border/60 bg-background/60 px-3 py-2.5 hover:border-primary/30 transition-colors">
                <div>
                  <p className="text-xs font-medium">{a.name}</p>
                  <p className="text-[11px] text-muted-foreground">{a.tag} · {a.assignee}</p>
                </div>
                <button className="text-[11px] font-medium text-primary hover:underline">Check-in</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
