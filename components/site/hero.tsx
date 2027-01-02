'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import {
  Boxes,
  Cpu,
  Server,
  ShieldCheck,
  QrCode,
  ArrowRight,
  CheckCircle2,
  Activity,
} from 'lucide-react';

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const tl = anime.timeline({
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });

    tl.add({
      targets: '[data-hero="badge"]',
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 700,
    })
      .add(
        {
          targets: '[data-hero="title-1"]',
          opacity: [0, 1],
          translateY: [60, 0],
          rotateX: [25, 0],
          duration: 900,
        },
        '-=400'
      )
      .add(
        {
          targets: '[data-hero="title-2"]',
          opacity: [0, 1],
          translateY: [60, 0],
          rotateX: [25, 0],
          duration: 900,
        },
        '-=700'
      )
      .add(
        {
          targets: '[data-hero="title-3"]',
          opacity: [0, 1],
          translateY: [60, 0],
          rotateX: [25, 0],
          duration: 900,
        },
        '-=700'
      )
      .add(
        {
          targets: '[data-hero="sub"]',
          opacity: [0, 1],
          translateY: [24, 0],
          duration: 700,
        },
        '-=500'
      )
      .add(
        {
          targets: '[data-hero="cta"]',
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 600,
          delay: anime.stagger(90),
        },
        '-=400'
      )
      .add(
        {
          targets: '[data-hero="card"]',
          opacity: [0, 1],
          translateY: [40, 0],
          rotate: [-12, 0],
          scale: [0.9, 1],
          duration: 900,
          delay: anime.stagger(120),
        },
        '-=600'
      )
      .add(
        {
          targets: '[data-hero="badge-circle"]',
          opacity: [0, 1],
          scale: [0.4, 1],
          rotate: [-180, 12],
          duration: 800,
        },
        '-=600'
      )
      .add(
        {
          targets: '[data-hero="arrow"]',
          opacity: [0, 1],
          scale: [0.5, 1],
          duration: 600,
          delay: anime.stagger(100),
        },
        '-=500'
      )
      .add(
        {
          targets: '[data-hero="feature-card"]',
          opacity: [0, 1],
          translateY: [50, 0],
          duration: 800,
          delay: anime.stagger(120),
        },
        '-=300'
      );

    // Floating loop
    anime({
      targets: '[data-hero="float-1"]',
      translateY: [0, -16, 0],
      duration: 5000,
      easing: 'easeInOutSine',
      loop: true,
    });
    anime({
      targets: '[data-hero="float-2"]',
      translateY: [0, -22, 0],
      duration: 6500,
      easing: 'easeInOutSine',
      loop: true,
    });
  }, []);

  // Scroll parallax for arrows + cards
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const onScroll = () => {
      const y = window.scrollY;
      const els = document.querySelectorAll<HTMLElement>('[data-hero-parallax]');
      els.forEach((el) => {
        const speed = parseFloat(el.dataset.heroParallax || '0');
        el.style.transform = `translateY(${y * speed}px)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[#0038FF] flex flex-col font-sans selection:bg-[#CCFF00] selection:text-black relative overflow-hidden w-full"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />
      {/* Soft radial glow */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-[#2553ff] blur-[140px] opacity-50 pointer-events-none z-0" />

      {/* Hero content */}
      <main className="flex-1 relative z-10 pt-28 sm:pt-36 pb-32 md:pb-48 px-4 flex flex-col items-center justify-center w-full max-w-[1440px] mx-auto">
        <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center z-10 mt-4 mb-16">
          {/* Badge */}
          <div
            data-hero="badge"
            className="bg-white text-black font-semibold text-xs sm:text-sm px-4 py-1.5 rounded-full inline-flex items-center gap-2 shadow-lg border-2 border-white/60 mb-8"
          >
            <span className="bg-gradient-to-br from-blue-500 to-blue-300 text-white px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
              Novo
            </span>
            Inventário automatizado com QR Code & etiquetas
            <ArrowRight className="h-3.5 w-3.5" />
          </div>

          {/* Text stack */}
          <div className="w-full flex flex-col items-center relative z-10 space-y-2 md:space-y-4">
            <div
              data-hero="title-1"
              className="w-full flex justify-start pl-[6%] md:pl-[22%] relative z-30"
              style={{ perspective: '800px' }}
            >
              <h1
                className="text-[clamp(3.5rem,11vw,150px)] font-black leading-[0.85] tracking-tighter text-[#CCFF00] m-0 p-0 uppercase"
                style={{
                  fontFamily: '"Arial Black", Impact, sans-serif',
                  textShadow:
                    '1px 1px 0 #001A99, 2px 2px 0 #001A99, 3px 3px 0 #001A99, 4px 4px 0 #001A99, 5px 5px 0 #001A99, 6px 6px 0 #001A99, 7px 7px 0 #001A99, 8px 8px 0 #001A99, 9px 9px 0 #001A99, 10px 10px 0 #001A99, 11px 11px 0 #001A99, 12px 12px 0 #001A99',
                }}
              >
                CONTROLE
              </h1>
            </div>

            <div
              data-hero="title-2"
              className="w-full flex justify-center relative z-20"
              style={{ perspective: '800px' }}
            >
              <h1
                className="text-[clamp(4rem,14vw,210px)] font-black leading-[0.85] tracking-tighter text-white m-0 p-0 uppercase"
                style={{
                  fontFamily: '"Arial Black", Impact, sans-serif',
                  textShadow:
                    '1px 1px 0 #001A99, 2px 2px 0 #001A99, 3px 3px 0 #001A99, 4px 4px 0 #001A99, 5px 5px 0 #001A99, 6px 6px 0 #001A99, 7px 7px 0 #001A99, 8px 8px 0 #001A99, 9px 9px 0 #001A99, 10px 10px 0 #001A99, 11px 11px 0 #001A99, 12px 12px 0 #001A99, 13px 13px 0 #001A99, 14px 14px 0 #001A99',
                }}
              >
                INVENTÁRIO
              </h1>
            </div>

            <div
              data-hero="title-3"
              className="w-full flex justify-start pl-[12%] md:pl-[28%] relative z-10"
              style={{ perspective: '800px' }}
            >
              <h1
                className="text-[clamp(3.5rem,11vw,150px)] font-black leading-[0.85] tracking-tighter text-white m-0 p-0 uppercase"
                style={{
                  fontFamily: '"Arial Black", Impact, sans-serif',
                  textShadow:
                    '1px 1px 0 #001A99, 2px 2px 0 #001A99, 3px 3px 0 #001A99, 4px 4px 0 #001A99, 5px 5px 0 #001A99, 6px 6px 0 #001A99, 7px 7px 0 #001A99, 8px 8px 0 #001A99, 9px 9px 0 #001A99, 10px 10px 0 #001A99, 11px 11px 0 #001A99, 12px 12px 0 #001A99, 13px 13px 0 #001A99, 14px 14px 0 #001A99',
                }}
              >
                DE TI
              </h1>
            </div>
          </div>

          {/* Subheadline */}
          <p
            data-hero="sub"
            className="mt-8 text-base sm:text-xl text-white/85 font-medium max-w-2xl mx-auto leading-relaxed px-4"
          >
            Cadastre computadores, notebooks, servidores, switches, licenças e periféricos.
            Acompanhe localização, movimentações, garantias e auditorias — com relatórios em tempo real.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              data-hero="cta"
              href="/login"
              className="px-6 py-3 bg-[#CCFF00] text-black text-base font-bold rounded-xl shadow-lg hover:scale-[1.03] active:scale-95 transition-transform border-2 border-black/10"
            >
              Criar conta grátis
            </a>
            <a
              data-hero="cta"
              href="/dashboard"
              className="px-6 py-3 bg-white/10 backdrop-blur text-white text-base font-bold rounded-xl border-2 border-white/40 hover:bg-white/20 transition-colors"
            >
              Ver demonstração
            </a>
          </div>

          {/* Absolute overlays */}
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Floating glass card 1 */}
            <div
              data-hero="card"
              data-hero-float
              className="absolute bottom-[6%] left-[2%] md:left-[16%] z-30 pointer-events-auto"
            >
              <div
                data-hero="float-1"
                className="w-40 md:w-52 aspect-[3/3.5] bg-white/20 backdrop-blur-md border border-white/40 rounded-[2rem] p-5 flex flex-col items-center justify-center rotate-[-12deg] shadow-2xl hover:rotate-0 transition-transform duration-500"
              >
                <div className="w-16 h-16 md:w-24 md:h-24 bg-[#CCFF00] rounded-full flex items-center justify-center mb-4 shadow-inner border-[3px] border-white/50">
                  <Cpu className="h-8 w-8 md:h-10 md:w-10 text-black" />
                </div>
                <div className="text-center mt-2">
                  <p className="font-bold text-sm md:text-lg text-white">NB-00231</p>
                  <p className="text-[10px] md:text-xs text-white/80 mt-1">Notebook · Em uso</p>
                </div>
              </div>
            </div>

            {/* Floating glass card 2 */}
            <div
              data-hero="card"
              data-hero-float
              className="absolute top-[10%] right-[2%] md:right-[16%] z-30 pointer-events-auto"
            >
              <div
                data-hero="float-2"
                className="w-40 md:w-52 aspect-[3/3.5] bg-white/20 backdrop-blur-md border border-white/40 rounded-[2rem] p-5 flex flex-col items-center justify-center rotate-[12deg] shadow-2xl hover:rotate-0 transition-transform duration-500"
              >
                <div className="w-16 h-16 md:w-24 md:h-24 bg-[#0038FF] rounded-full flex items-center justify-center mb-4 shadow-inner border-[3px] border-white/50">
                  <Server className="h-8 w-8 md:h-10 md:w-10 text-white" />
                </div>
                <div className="text-center mt-2">
                  <p className="font-bold text-sm md:text-lg text-white">SRV-0042</p>
                  <p className="text-[10px] md:text-xs text-white/80 mt-1">Servidor · Ativo</p>
                </div>
              </div>
            </div>

            {/* Decorative arrows */}
            <div
              data-hero="arrow"
              data-hero-parallax="0.12"
              className="absolute bottom-[2%] left-[0%] md:left-[8%] w-24 h-24 md:w-32 md:h-32 z-20"
            >
              <ArrowGreenLeft />
            </div>
            <div
              data-hero="arrow"
              data-hero-parallax="-0.1"
              className="absolute top-[4%] right-[0%] md:right-[8%] w-24 h-24 md:w-32 md:h-32 z-20"
            >
              <ArrowGreenRight />
            </div>

            {/* Circular badge */}
            <div
              data-hero="badge-circle"
              className="absolute bottom-[-8%] right-[2%] md:right-[12%] z-40 pointer-events-auto"
            >
              <CircularBadge />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom features section */}
      <section className="bg-white text-black rounded-t-[2.5rem] md:rounded-t-[3.5rem] px-6 py-12 md:px-10 md:py-16 relative z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.2)] mt-auto w-full">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <FeatureCard
            title="CADASTRE"
            subtitle="SEUS ATIVOS"
            desc="computadores, servidores, redes e periféricos"
            graphic={
              <div className="relative w-full flex justify-center mt-6">
                <div className="flex items-center bg-[#0038FF] rounded-2xl p-2 pr-16 text-white shadow-lg">
                  <div className="w-8 h-8 bg-[#CCFF00] rounded-full mr-3 border border-white/30 flex items-center justify-center">
                    <Boxes className="h-4 w-4 text-black" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-bold leading-none">NB-00231</p>
                    <p className="text-[8px] text-white/70 leading-none mt-1">Notebook Dell</p>
                  </div>
                </div>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#CCFF00] text-black font-black text-[10px] px-3 py-2 rounded-xl shadow-md">
                  1.284 ativos
                </div>
              </div>
            }
          />
          <FeatureCard
            title="CONTROLE"
            subtitle="MOVIMENTAÇÕES"
            desc="check-in, check-out e empréstimos com QR Code"
            graphic={
              <div className="relative w-full flex justify-center mt-6">
                <div className="flex items-center bg-[#0038FF] rounded-full p-1.5 text-white shadow-lg">
                  <div className="bg-white/20 text-white font-bold text-sm px-4 py-2 rounded-full mr-2">
                    +1.000.000
                  </div>
                  <div className="font-bold text-xs px-4">mov.</div>
                </div>
                <div className="absolute -bottom-6 right-1/3 bg-[#CCFF00] rounded-full p-2.5 shadow-lg rotate-12">
                  <QrCode className="w-4 h-4 text-black" />
                </div>
              </div>
            }
          />
          <FeatureCard
            title="AUDITORIA"
            subtitle="SIMPLIFICADA"
            desc="relatórios prontos e exportáveis em tempo real"
            graphic={
              <div className="flex flex-col items-center bg-[#CCFF00] rounded-[2rem] px-6 py-4 text-black shadow-lg mt-6 relative w-full max-w-[220px]">
                <p className="text-[9px] font-bold uppercase tracking-wider mb-1">
                  Disponibilidade
                </p>
                <p className="text-xl font-black flex items-center gap-1">
                  <Activity className="h-4 w-4" /> 99,9%
                </p>
                <div className="absolute -bottom-2 left-8 w-5 h-5 bg-[#CCFF00] rotate-45" />
              </div>
            }
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  title,
  subtitle,
  desc,
  graphic,
}: {
  title: string;
  subtitle: string;
  desc: string;
  graphic: React.ReactNode;
}) {
  return (
    <div
      data-hero="feature-card"
      className="bg-[#F8F9FA] rounded-[2rem] p-8 flex flex-col items-center text-center relative h-64 border border-gray-100 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
    >
      <h3 className="text-xl md:text-2xl uppercase leading-tight mb-2 font-black">
        {title}
        <br />
        {subtitle}
      </h3>
      <p className="text-[10px] md:text-xs text-black/60 font-bold mb-auto">{desc}</p>
      {graphic}
    </div>
  );
}

const ArrowGreenLeft = () => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full text-[#CCFF00] stroke-current overflow-visible"
    fill="none"
    strokeWidth="6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10,90 C 10,40 40,20 60,50 C 70,65 80,75 95,70" />
    <path d="M80,55 L95,70 L85,85" />
  </svg>
);

const ArrowGreenRight = () => (
  <svg
    viewBox="0 0 100 100"
    className="w-full h-full text-[#CCFF00] stroke-current overflow-visible"
    fill="none"
    strokeWidth="6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M90,10 C 80,60 60,80 40,60 C 20,40 40,20 60,30 C 80,40 70,70 50,80" />
    <path d="M65,75 L50,80 L55,65" />
  </svg>
);

const CircularBadge = () => (
  <div className="relative w-28 h-28 md:w-36 md:h-36 bg-[#CCFF00] rounded-full flex items-center justify-center shadow-xl rotate-12 hover:scale-105 transition-transform cursor-pointer border-[3px] border-black/5">
    <div className="absolute inset-1 animate-[spin_10s_linear_infinite]">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path
          id="circlePath"
          d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          fill="none"
        />
        <text className="text-[11px] font-black tracking-[0.18em] uppercase" fill="black">
          <textPath href="#circlePath" startOffset="0%">
            COMECE GRÁTIS • COMECE GRÁTIS •{' '}
          </textPath>
        </text>
      </svg>
    </div>
    <div className="absolute inset-0 flex items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        className="w-10 h-10 text-black stroke-current overflow-visible"
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20,80 Q 40,50 30,30 T 80,20" />
        <path d="M60,10 L80,20 L70,40" />
      </svg>
    </div>
  </div>
);
