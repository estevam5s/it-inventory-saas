'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { Headphones, Mail, MessageSquare, BookOpen, Video } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';

const channels = [
  { icon: Mail, title: 'E-mail', desc: 'suporte@inventarioti.com.br', meta: 'Resposta em até 4h' },
  { icon: MessageSquare, title: 'Chat ao vivo', desc: 'Disponível 9h–18h', meta: 'Seg–Sex' },
  { icon: Video, title: 'Vídeo chamada', desc: 'Agende com seu CSM', meta: 'Premium' },
  { icon: BookOpen, title: 'Central de ajuda', desc: 'Docs, tutoriais e API', meta: 'Self-service' },
];

export default function SuportePage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({
      targets: ref.current?.querySelectorAll('[data-card]'),
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 700,
      delay: anime.stagger(90),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  return (
    <div ref={ref}>
      <PageHeader title="Suporte" description="Estamos aqui para ajudar sua operação" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {channels.map((c) => (
          <div key={c.title} data-card className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all">
            <div className="flex items-center gap-3">
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-primary/10 text-primary">
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">{c.title}</p>
                <p className="text-xs text-muted-foreground">{c.desc}</p>
              </div>
              <span className="ml-auto text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{c.meta}</span>
            </div>
          </div>
        ))}
      </div>
      <div data-card className="mt-5 rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-6 flex items-center gap-4">
        <div className="grid place-items-center h-12 w-12 rounded-xl bg-primary text-primary-foreground">
          <Headphones className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm font-semibold">Plano Business · Suporte prioritário</p>
          <p className="text-xs text-muted-foreground">Seu gerente de sucesso: Ana Prado · ana@inventarioti.com.br</p>
        </div>
      </div>
    </div>
  );
}
