'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard, Cpu, Server, MonitorSmartphone, QrCode, ShieldCheck, Wrench,
  ArrowLeftRight, Users, Building2, BarChart3, Bell, ClipboardCheck, Tags, FileBadge2,
  Settings, Boxes, ChevronLeft, ChevronRight, Search, LogOut, Layers, CalendarClock,
  DollarSign, Package, ScanLine, Headphones, TrendingUp, PieChart, Workflow, Sparkles,
  ShoppingCart, Star, Globe, Database, Webhook, Crown, Activity, Pin,
} from 'lucide-react';

type NavItem = { label: string; href: string; icon: React.ComponentType<{ className?: string }>; badge?: string };
type NavGroup = { title: string; items: NavItem[] };

const groups: NavGroup[] = [
  {
    title: 'Visão geral',
    items: [
      { label: 'Dashboard geral', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Analytics', href: '/dashboard/analytics', icon: PieChart },
      { label: 'Alertas', href: '/dashboard/alertas', icon: Bell, badge: '6' },
      { label: 'Relatórios', href: '/dashboard/relatorios', icon: BarChart3 },
    ],
  },
  {
    title: 'Dashboards',
    items: [
      { label: 'Executivo', href: '/dashboard/dashboards/executivo', icon: Crown },
      { label: 'Operacional', href: '/dashboard/dashboards/operacional', icon: Activity },
      { label: 'Financeiro', href: '/dashboard/financeiro', icon: DollarSign },
      { label: 'Auditoria', href: '/dashboard/dashboards/auditoria', icon: ClipboardCheck },
      { label: 'Ativos críticos', href: '/dashboard/dashboards/criticos', icon: Star },
      { label: 'Compliance', href: '/dashboard/dashboards/compliance', icon: ShieldCheck },
    ],
  },
  {
    title: 'Ativos',
    items: [
      { label: 'Todos os ativos', href: '/dashboard/ativos', icon: Cpu },
      { label: 'Notebooks', href: '/dashboard/ativos/notebooks', icon: MonitorSmartphone },
      { label: 'Servidores', href: '/dashboard/ativos/servidores', icon: Server },
      { label: 'Periféricos', href: '/dashboard/ativos/perifericos', icon: Package },
      { label: 'Rede', href: '/dashboard/ativos/rede', icon: Layers },
      { label: 'Etiquetas & QR', href: '/dashboard/etiquetas', icon: QrCode },
      { label: 'Categorias', href: '/dashboard/categorias', icon: Tags },
    ],
  },
  {
    title: 'Operação',
    items: [
      { label: 'Movimentações', href: '/dashboard/movimentacoes', icon: ArrowLeftRight },
      { label: 'Check-in / Check-out', href: '/dashboard/check-in-out', icon: ScanLine },
      { label: 'Empréstimos', href: '/dashboard/emprestimos', icon: CalendarClock },
      { label: 'Inventário físico', href: '/dashboard/inventario', icon: ClipboardCheck },
      { label: 'Manutenções', href: '/dashboard/manutencoes', icon: Wrench },
    ],
  },
  {
    title: 'Gestão',
    items: [
      { label: 'Licenças & Assinaturas', href: '/dashboard/licencas', icon: ShieldCheck },
      { label: 'Garantias', href: '/dashboard/garantias', icon: FileBadge2 },
      { label: 'Compras & Estoque', href: '/dashboard/compras-estoque', icon: ShoppingCart },
      { label: 'Auditoria & Logs', href: '/dashboard/auditorias', icon: ClipboardCheck },
    ],
  },
  {
    title: 'Organização',
    items: [
      { label: 'Colaboradores', href: '/dashboard/colaboradores', icon: Users },
      { label: 'Filiais', href: '/dashboard/filiais', icon: Building2 },
      { label: 'Portal do colaborador', href: '/dashboard/portal-colaborador', icon: Users },
    ],
  },
  {
    title: 'Inteligência',
    items: [
      { label: 'Assistente de IA', href: '/dashboard/ia', icon: Sparkles },
      { label: 'Automações', href: '/dashboard/automacoes', icon: Workflow },
    ],
  },
  {
    title: 'Sistema',
    items: [
      { label: 'Integrações & API', href: '/dashboard/integracoes', icon: Webhook },
      { label: 'Central de ajuda', href: '/dashboard/central-ajuda', icon: Headphones },
      { label: 'Configurações', href: '/dashboard/configuracoes', icon: Settings },
    ],
  },
];

const pinned: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Ativos', href: '/dashboard/ativos', icon: Cpu },
  { label: 'Alertas', href: '/dashboard/alertas', icon: Bell },
];

export function Sidebar({
  collapsed, setCollapsed, mobileOpen, setMobileOpen,
}: {
  collapsed: boolean; setCollapsed: (v: boolean) => void;
  mobileOpen: boolean; setMobileOpen: (v: boolean) => void;
}) {
  const pathname = usePathname();
  const [query, setQuery] = useState('');
  const isActive = (href: string) => href === '/dashboard' ? pathname === '/dashboard' : pathname === href || pathname.startsWith(href + '/');

  const filtered = groups
    .map((g) => ({ ...g, items: g.items.filter((i) => i.label.toLowerCase().includes(query.toLowerCase())) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />}
      <aside className={`group/sidebar fixed lg:sticky top-0 z-50 lg:z-30 h-screen bg-card border-r border-border flex flex-col transition-all duration-300 ${collapsed ? 'lg:w-[72px]' : 'lg:w-[264px]'} ${mobileOpen ? 'w-[264px] translate-x-0' : 'w-[264px] -translate-x-full lg:translate-x-0'}`}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 h-16 px-4 border-b border-border flex-shrink-0">
          <div className="grid place-items-center h-9 w-9 rounded-xl bg-primary text-primary-foreground shadow-soft flex-shrink-0 transition-transform group-hover/sidebar:scale-105">
            <Boxes className="h-5 w-5" />
          </div>
          {!collapsed && <span className="text-[15px] font-semibold tracking-tight whitespace-nowrap">Inventário<span className="text-primary">TI</span></span>}
          <button onClick={() => setMobileOpen(false)} className="lg:hidden ml-auto text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted transition-colors"><ChevronLeft className="h-5 w-5" /></button>
        </div>

        {/* Search */}
        {!collapsed && (
          <div className="px-3 pt-3">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-2.5 h-9 text-xs text-muted-foreground focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10 transition-all">
              <Search className="h-3.5 w-3.5" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar rota…" className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground" />
              <kbd className="text-[10px] rounded border border-border px-1 py-0.5">⌘K</kbd>
            </div>
          </div>
        )}

        {/* Pinned */}
        {!collapsed && (
          <div className="px-2 pt-3">
            <p className="px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60 flex items-center gap-1.5"><Pin className="h-3 w-3" /> Fixados</p>
            <div className="space-y-0.5">
              {pinned.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                    className={`group/item relative flex items-center gap-2.5 px-2.5 h-9 rounded-lg text-sm font-medium transition-all ${active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                    <span className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-primary transition-all ${active ? 'opacity-100' : 'opacity-0 group-hover/item:opacity-40'}`} />
                    <item.icon className={`h-[18px] w-[18px] flex-shrink-0 ${active ? 'text-primary' : ''}`} />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-4 sidebar-scroll">
          {filtered.map((g) => (
            <div key={g.title}>
              {!collapsed && <p className="px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">{g.title}</p>}
              {!collapsed && <div className="mb-1.5 h-px bg-border/40 mx-2" />}
              <div className="space-y-0.5">
                {g.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} title={collapsed ? item.label : undefined}
                      className={`group/item relative flex items-center gap-2.5 px-2.5 h-9 rounded-lg text-sm font-medium transition-all ${active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'} ${collapsed ? 'lg:justify-center' : ''}`}>
                      <span className={`absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-primary transition-all ${active ? 'opacity-100' : 'opacity-0 group-hover/item:opacity-40'}`} />
                      <item.icon className={`h-[18px] w-[18px] flex-shrink-0 transition-transform group-hover/item:scale-110 ${active ? 'text-primary' : ''}`} />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                      {!collapsed && item.badge && <span className="ml-auto text-[10px] font-bold rounded-full bg-primary text-primary-foreground px-1.5 py-0.5 animate-pulse">{item.badge}</span>}
                      {collapsed && item.badge && <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
          {filtered.length === 0 && !collapsed && <p className="px-2.5 text-xs text-muted-foreground">Nenhuma rota encontrada.</p>}
        </nav>

        {/* Collapse toggle */}
        <div className="hidden lg:block px-2 pb-2">
          <button onClick={() => setCollapsed(!collapsed)} className="w-full flex items-center justify-center gap-2 h-9 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <><ChevronLeft className="h-4 w-4" /><span>Recolher</span></>}
          </button>
        </div>

        {/* User */}
        <div className="border-t border-border p-3 flex-shrink-0">
          <div className={`flex items-center gap-2.5 ${collapsed ? 'lg:justify-center' : ''}`}>
            <div className="grid place-items-center h-9 w-9 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 text-primary text-xs font-semibold flex-shrink-0 ring-2 ring-primary/10">MC</div>
            {!collapsed && <div className="min-w-0 flex-1"><p className="text-xs font-semibold truncate">Mariana Costa</p><p className="text-[11px] text-muted-foreground truncate">Head de TI · Nimbus</p></div>}
            {!collapsed && <Link href="/login" className="text-muted-foreground hover:text-destructive transition-colors p-1 rounded-md hover:bg-muted"><LogOut className="h-4 w-4" /></Link>}
          </div>
        </div>
      </aside>
    </>
  );
}
