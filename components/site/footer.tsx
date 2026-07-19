'use client';

import Link from 'next/link';
import { useTheme } from 'next-themes';
import {
  Boxes,
  Sun,
  Moon,
  ArrowUp,
  Mail,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Facebook,
  Heart,
  MessageCircle,
} from 'lucide-react';

const navigation = {
  categories: [
    {
      id: 'produto',
      name: 'Produto',
      sections: [
        {
          id: 'recursos',
          name: 'Recursos',
          items: [
            { name: 'Recursos', href: '/#recursos' },
            { name: 'Demonstração', href: '/demonstracao' },
            { name: 'Preços', href: '/precos' },
          ],
        },
        {
          id: 'avancado',
          name: 'Avançado',
          items: [
            { name: 'Recursos avançados', href: '/recursos-avancados' },
            { name: 'Integrações', href: '/integracoes' },
            { name: 'Dashboard', href: '/dashboard' },
          ],
        },
        {
          id: 'empresa',
          name: 'Empresa',
          items: [
            { name: 'Sobre nós', href: '/sobre' },
            { name: 'Carreiras', href: '/carreiras' },
            { name: 'Contato', href: '/contato' },
          ],
        },
        {
          id: 'recursos-doc',
          name: 'Recursos',
          items: [
            { name: 'Documentação', href: '/documentacao' },
            { name: 'API Reference', href: '/api-reference' },
            { name: 'Blog', href: '/blog' },
          ],
        },
        {
          id: 'legal',
          name: 'Legal',
          items: [
            { name: 'Privacidade', href: '/privacidade' },
            { name: 'Termos', href: '/termos' },
            { name: 'LGPD', href: '/lgpd' },
          ],
        },
        {
          id: 'conta',
          name: 'Conta',
          items: [
            { name: 'Entrar', href: '/login' },
            { name: 'Criar conta', href: '/login' },
            { name: 'Status', href: '/status' },
          ],
        },
      ],
    },
  ],
};

const Underline =
  'hover:-translate-y-1 border border-dotted rounded-xl p-2.5 transition-transform hover:border-primary/40 hover:text-primary';

function handleScrollTop() {
  if (typeof window !== 'undefined') {
    window.scroll({ top: 0, behavior: 'smooth' });
  }
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center rounded-full border border-dotted p-1">
        <button
          onClick={() => setTheme('light')}
          aria-label="Tema claro"
          className="bg-black mr-2 rounded-full p-2 text-white dark:bg-background dark:text-white"
        >
          <Sun className="h-5 w-5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={handleScrollTop}
          aria-label="Voltar ao topo"
          className="rounded-full p-2 hover:bg-muted transition-colors"
        >
          <ArrowUp className="h-3 w-3" />
        </button>
        <button
          onClick={() => setTheme('dark')}
          aria-label="Tema escuro"
          className="dark:bg-black ml-2 rounded-full p-2 text-black dark:text-white"
        >
          <Moon className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-ali/20 mx-auto w-full border-b border-t px-2">
      <div className="relative mx-auto grid max-w-7xl items-center justify-center gap-6 p-10 pb-0 md:flex">
        <Link href="/" className="flex items-center justify-center">
          <div className="grid place-items-center h-10 w-10 rounded-xl bg-primary text-primary-foreground shadow-soft">
            <Boxes className="h-5 w-5" />
          </div>
        </Link>
        <p className="bg-transparent text-center text-xs leading-5 text-primary/70 md:text-left max-w-2xl">
          Bem-vindo ao InventárioTI, onde organização encontra tecnologia para dar controle
          total dos seus ativos de TI. Especializados em transformar operações de TI em
          processos claros, auditáveis e eficientes. Da cadastro à auditoria, ajudamos
          empresas, MSPs e departamentos de TI a eliminarem perdas e ganharem visibilidade
          real sobre cada computador, servidor, licença e periférico.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="border-b border-dotted" />
        <div className="py-10">
          {navigation.categories.map((category) => (
            <div
              key={category.name}
              className="grid grid-cols-2 flex-row justify-between gap-6 leading-6 sm:grid-cols-3 md:flex"
            >
              {category.sections.map((section) => (
                <div key={section.name}>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {section.name}
                  </p>
                  <ul
                    role="list"
                    className="flex flex-col space-y-2"
                  >
                    {section.items.map((item) => (
                      <li key={item.name} className="flow-root">
                        <Link
                          href={item.href}
                          className="text-sm text-slate-600 hover:text-black dark:text-slate-400 hover:dark:text-white md:text-xs transition-colors"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="border-b border-dotted" />
      </div>

      <div className="flex flex-wrap justify-center gap-y-6">
        <div className="flex flex-wrap items-center justify-center gap-3 gap-y-4 px-6">
          <Link aria-label="Email" href="mailto:contato@inventarioti.com.br" className={Underline}>
            <Mail strokeWidth={1.5} className="h-5 w-5" />
          </Link>
          <Link aria-label="X" href="#" className={Underline}>
            <Twitter className="h-5 w-5" />
          </Link>
          <Link aria-label="Instagram" href="#" className={Underline}>
            <Instagram className="h-5 w-5" />
          </Link>
          <Link aria-label="LinkedIn" href="#" className={Underline}>
            <Linkedin className="h-5 w-5" />
          </Link>
          <Link aria-label="YouTube" href="#" className={Underline}>
            <Youtube className="h-5 w-5" />
          </Link>
          <Link aria-label="Facebook" href="#" className={Underline}>
            <Facebook className="h-5 w-5" />
          </Link>
          <Link aria-label="WhatsApp" href="#" className={Underline}>
            <MessageCircle className="h-5 w-5" />
          </Link>
        </div>
        <ThemeToggle />
      </div>

      <div className="mx-auto mb-10 mt-10 flex flex-col justify-between text-center text-xs md:max-w-7xl">
        <div className="flex flex-row items-center justify-center gap-1 text-slate-600 dark:text-slate-400">
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span>Feito com</span>
          <Heart className="text-red-600 mx-1 h-4 w-4 animate-pulse" />
          <span>por</span>
          <span className="hover:text-primary cursor-pointer text-black dark:text-white">
            <Link aria-label="Logo" className="font-bold" href="/">
              InventárioTI
            </Link>
          </span>
          <span>·</span>
          <span className="text-slate-600 dark:text-slate-400">LGPD compliant</span>
        </div>
      </div>
    </footer>
  );
}
