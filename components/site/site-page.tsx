'use client';

import { useEffect } from 'react';
import anime from 'animejs';
import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import * as LucideIcons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Crumb = { label: string; href?: string };

export function SitePage({
  eyebrow,
  title,
  subtitle,
  crumbs = [],
  children,
  cta,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  cta?: { label: string; href: string; variant?: 'default' | 'outline' };
}) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({
      targets: '[data-page-anim]',
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 700,
      delay: anime.stagger(80),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)] opacity-50" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-[400px] w-[700px] rounded-full bg-primary/15 blur-[130px]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {crumbs.length > 0 && (
            <nav data-page-anim className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">Início</Link>
              {crumbs.map((c) => (
                <span key={c.label} className="flex items-center gap-1.5">
                  <span className="text-muted-foreground/50">/</span>
                  {c.href ? <Link href={c.href} className="hover:text-foreground transition-colors">{c.label}</Link> : <span className="text-foreground">{c.label}</span>}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && (
            <span data-page-anim className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              {eyebrow}
            </span>
          )}
          <h1 data-page-anim className="mt-3 text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-balance max-w-3xl">
            {title}
          </h1>
          {subtitle && (
            <p data-page-anim className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl text-pretty leading-relaxed">
              {subtitle}
            </p>
          )}
          {cta && (
            <div data-page-anim className="mt-8">
              <Button asChild size="lg" variant={cta.variant || 'default'} className="shadow-soft group">
                <Link href={cta.href}>
                  {cta.label}
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-7xl px-5 sm:px-8 pb-20"
      >
        {children}
      </motion.div>
      <Footer />
    </main>
  );
}

export function PageCard({ title, desc, icon, items }: { title: string; desc: string; icon: string; items?: string[] }) {
  const Icon = (LucideIcons as unknown as Record<string, LucideIcon>)[icon] || LucideIcons.Circle;
  return (
    <div data-page-anim className="group rounded-2xl border border-border/70 bg-card p-6 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300">
      <div className="grid place-items-center h-11 w-11 rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-105">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-base font-semibold tracking-tight">{title}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{desc}</p>
      {items && (
        <ul className="mt-4 space-y-2">
          {items.map((i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary/60 flex-shrink-0" />
              {i}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
