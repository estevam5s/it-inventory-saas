'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { AlertTriangle, Info, ShieldAlert, Bell } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { alerts } from '@/lib/mock-data';

const levelTone: Record<string, { bg: string; icon: typeof Info; color: string }> = {
  info: { bg: 'bg-primary/10', icon: Info, color: 'text-primary' },
  warning: { bg: 'bg-chart-3/15', icon: AlertTriangle, color: 'text-chart-3' },
  critical: { bg: 'bg-destructive/10', icon: ShieldAlert, color: 'text-destructive' },
};

export default function AlertasPage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({
      targets: ref.current?.querySelectorAll('[data-card]'),
      opacity: [0, 1],
      translateX: [-12, 0],
      duration: 600,
      delay: anime.stagger(60),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  return (
    <div ref={ref}>
      <PageHeader title="Alertas" description="Notificações de garantias, licenças e manutenções" />
      <div className="space-y-3">
        {alerts.map((a) => {
          const t = levelTone[a.level];
          return (
            <div key={a.id} data-card className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft hover:shadow-card transition-all">
              <div className={`grid place-items-center h-10 w-10 rounded-xl ${t.bg} ${t.color} flex-shrink-0`}>
                <t.icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{a.title}</p>
                <p className="text-[11px] text-muted-foreground">{a.date}</p>
              </div>
              <span className={`text-[11px] font-semibold uppercase px-2 py-0.5 rounded ${t.bg} ${t.color}`}>
                {a.level}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
