'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Boxes, Mail, Lock, ArrowRight, Eye, EyeOff, ShieldCheck, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { loadTurnstile, ensureHuman, TURNSTILE_SITE_KEY } from "@/lib/turnstile-client";

const MOCK_EMAIL = 'usuario@usuario.com';
const MOCK_PASSWORD = 'usuario123';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);


  useEffect(() => { loadTurnstile(); }, []);
  useEffect(() => {
    // Pre-fill demo credentials hint
    setEmail(MOCK_EMAIL);
    setPassword(MOCK_PASSWORD);
  }, []);

  const onSubmit = async (e: FormEvent) => {
    if (typeof (e as any)?.preventDefault === "function") (e as any).preventDefault();
    const __h = await ensureHuman(); if (!__h.ok) { try { (setError as any)(__h.reason || "Verificação anti-robô falhou."); } catch {} return; }

    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (email.trim() === MOCK_EMAIL && password === MOCK_PASSWORD) {
        try {
          localStorage.setItem('inventario_ti_session', JSON.stringify({ email, t: Date.now() }));
        } catch {}
        router.push('/dashboard');
      } else {
        setError('Credenciais inválidas. Use os dados de demonstração abaixo.');
        setLoading(false);
      }
    }, 650);
  };

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Left: form */}
      <div className="flex flex-col px-6 sm:px-12 py-10">
        <Link href="/" className="flex items-center gap-2.5 self-start">
          <div className="grid place-items-center h-9 w-9 rounded-xl bg-primary text-primary-foreground shadow-soft">
            <Boxes className="h-5 w-5" />
          </div>
          <span className="text-[17px] font-semibold tracking-tight">
            Inventário<span className="text-primary">TI</span>
          </span>
        </Link>

        <div className="flex-1 flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-sm mx-auto"
          >
            <h1 className="text-3xl font-semibold tracking-tight">Bem-vindo de volta</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Acesse o painel de controle de inventário de TI.
            </p>

            {/* Demo credentials box */}
            <div className="mt-6 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" /> Dados de demonstração
              </p>
              <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                <p>
                  <span className="font-medium text-foreground">Login:</span> {MOCK_EMAIL}
                </p>
                <p>
                  <span className="font-medium text-foreground">Senha:</span> {MOCK_PASSWORD}
                </p>
              </div>
            </div>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@empresa.com"
                    className="pl-9"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type={show ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-9 pr-9"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label="Mostrar senha"
                  >
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                  <AlertCircle className="h-4 w-4" /> {error}
                </div>
              )}

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-muted-foreground cursor-pointer">
                  <input type="checkbox" className="rounded border-border" /> Lembrar-me
                </label>
                <a href="#" className="text-primary hover:underline">
                  Esqueci a senha
                </a>
              </div>

              {TURNSTILE_SITE_KEY && (
                <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="auto" data-language="pt-br" data-size="flexible" />
              )}
              <Button type="submit" className="w-full shadow-soft group" disabled={loading}>
                {loading ? 'Entrando…' : 'Entrar no painel'}
                {!loading && (
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                )}
              </Button>
            </form>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              Não tem conta?{' '}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Criar conta grátis
              </Link>
            </p>
          </motion.div>
        </div>

        <p className="text-center text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} InventárioTI · LGPD compliant
        </p>
      </div>

      {/* Right: visual */}
      <div className="hidden lg:block relative overflow-hidden bg-[#0038FF]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-[#2553ff] blur-[140px] opacity-60" />
        <div className="relative h-full flex flex-col items-center justify-center p-12 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[clamp(3rem,7vw,80px)] font-black uppercase tracking-tighter text-white leading-[0.9]"
            style={{
              fontFamily: '"Arial Black", Impact, sans-serif',
              textShadow:
                '1px 1px 0 #001A99, 2px 2px 0 #001A99, 3px 3px 0 #001A99, 4px 4px 0 #001A99, 5px 5px 0 #001A99, 6px 6px 0 #001A99, 7px 7px 0 #001A99, 8px 8px 0 #001A99',
            }}
          >
            CONTROLE
            <br />
            <span className="text-[#CCFF00]">TOTAL</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-md text-white/80 text-sm leading-relaxed"
          >
            Milhares de empresas já organizaram seu inventário de TI com a nossa plataforma.
          </motion.p>
          <div className="mt-10 grid grid-cols-3 gap-4 w-full max-w-md">
            {[
              { v: '50k+', l: 'Ativos' },
              { v: '2k+', l: 'Empresas' },
              { v: '99,9%', l: 'Uptime' },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur p-4"
              >
                <p className="text-2xl font-bold text-white">{s.v}</p>
                <p className="text-[11px] text-white/70">{s.l}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
