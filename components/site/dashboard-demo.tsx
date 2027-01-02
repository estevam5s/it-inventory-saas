'use client';

import {
  Boxes,
  Cpu,
  Server,
  MonitorSmartphone,
  QrCode,
  ShieldCheck,
  Wrench,
  Activity,
  ArrowUpRight,
  Download,
  Filter,
  Search,
} from 'lucide-react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { SectionHeading } from './section-heading';

const assets = [
  { name: 'Notebook Dell Latitude 5440', cat: 'Notebook', status: 'Em uso', tone: 'primary' },
  { name: 'Servidor HPE ProLiant DL380', cat: 'Servidor', status: 'Ativo', tone: 'chart-2' },
  { name: 'Switch Cisco Catalyst 2960', cat: 'Rede', status: 'Ativo', tone: 'chart-2' },
  { name: 'Licença Microsoft 365 E3', cat: 'Software', status: 'Atribuída', tone: 'primary' },
  { name: 'Monitor LG UltraFine 27"', cat: 'Periférico', status: 'Em uso', tone: 'primary' },
  { name: 'Notebook Lenovo ThinkPad X1', cat: 'Notebook', status: 'Manutenção', tone: 'chart-3' },
];

const toneMap: Record<string, string> = {
  primary: 'bg-primary/10 text-primary',
  'chart-2': 'bg-chart-2/10 text-chart-2',
  'chart-3': 'bg-chart-3/15 text-chart-3',
};

export function DashboardDemo() {
  const ref = useScrollReveal<HTMLDivElement>({ y: 40, duration: 1100 });
  return (
    <section id="demonstracao" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Demonstração"
          title="Um dashboard pensado para decisões rápidas"
          subtitle="Visualize ativos, movimentações, licenças e alertas em uma interface limpa e responsiva."
        />
        <div ref={ref} className="mt-14 preserve-3d perspective-1000">
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}

function DashboardMockup() {
  return (
    <div className="relative mx-auto max-w-6xl">
      <div className="absolute -inset-x-8 -top-6 -bottom-10 -z-10 bg-gradient-to-b from-primary/10 to-transparent blur-2xl" />
      <div className="rounded-2xl border border-border/70 bg-card shadow-float overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center gap-2 px-4 h-12 border-b border-border/60 bg-background/60">
          <span className="h-3 w-3 rounded-full bg-destructive/70" />
          <span className="h-3 w-3 rounded-full bg-chart-3/70" />
          <span className="h-3 w-3 rounded-full bg-chart-2/70" />
          <div className="ml-4 hidden sm:flex items-center gap-2 flex-1 max-w-md rounded-lg border border-border/70 bg-background px-2.5 h-8 text-xs text-muted-foreground">
            <Search className="h-3.5 w-3.5" />
            Buscar ativos, colaboradores, licenças…
          </div>
        </div>

        <div className="grid grid-cols-12 min-h-[520px]">
          {/* Sidebar */}
          <aside className="hidden md:flex col-span-2 flex-col gap-1 p-3 border-r border-border/60 bg-background/40">
            <div className="px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
              Operação
            </div>
            {[
              { icon: Boxes, label: 'Dashboard', active: true },
              { icon: Cpu, label: 'Ativos' },
              { icon: Server, label: 'Servidores' },
              { icon: MonitorSmartphone, label: 'Periféricos' },
              { icon: QrCode, label: 'Etiquetas' },
              { icon: ShieldCheck, label: 'Licenças' },
              { icon: Wrench, label: 'Manutenções' },
            ].map((i) => (
              <div
                key={i.label}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium ${
                  i.active
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted/60'
                }`}
              >
                <i.icon className="h-4 w-4" />
                {i.label}
              </div>
            ))}
          </aside>

          {/* Main */}
          <div className="col-span-12 md:col-span-10 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-muted-foreground">Inventário</p>
                <h3 className="text-lg font-semibold tracking-tight">Todos os ativos · Filial SP</h3>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-border/70 bg-background px-2.5 h-8 text-xs text-muted-foreground">
                  <Filter className="h-3.5 w-3.5" /> Filtrar
                </div>
                <div className="flex items-center gap-1.5 rounded-lg border border-border/70 bg-background px-2.5 h-8 text-xs text-muted-foreground">
                  <Download className="h-3.5 w-3.5" /> Exportar
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-2.5 h-8 text-xs font-medium shadow-soft">
                  <QrCode className="h-3.5 w-3.5" /> Novo ativo
                </div>
              </div>
            </div>

            {/* KPIs */}
            <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: 'Ativos totais', value: '1.284', delta: '+3,2%', up: true },
                { label: 'Em uso', value: '1.107', delta: '+1,8%', up: true },
                { label: 'Em manutenção', value: '42', delta: '-12%', up: false },
                { label: 'Licenças ativas', value: '638', delta: '+5,4%', up: true },
              ].map((k) => (
                <div
                  key={k.label}
                  className="rounded-xl border border-border/60 bg-background/70 p-3.5 shadow-soft"
                >
                  <p className="text-[11px] text-muted-foreground">{k.label}</p>
                  <p className="mt-1 text-xl font-semibold tracking-tight">{k.value}</p>
                  <p className={`text-[11px] flex items-center gap-1 ${k.up ? 'text-chart-2' : 'text-chart-3'}`}>
                    <ArrowUpRight className="h-3 w-3" /> {k.delta}
                  </p>
                </div>
              ))}
            </div>

            {/* Chart + alerts */}
            <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-3">
              <div className="lg:col-span-2 rounded-xl border border-border/60 bg-background/70 p-4 shadow-soft">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium">Movimentações · 30 dias</p>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Activity className="h-3.5 w-3.5 text-primary" /> Tempo real
                  </span>
                </div>
                <Chart />
              </div>
              <div className="rounded-xl border border-border/60 bg-background/70 p-4 shadow-soft">
                <p className="text-xs font-medium mb-3">Alertas</p>
                <div className="space-y-2.5">
                  {[
                    { t: 'Garantia vence em 7 dias', c: 'text-chart-3' },
                    { t: 'Licença MS Office expira', c: 'text-chart-3' },
                    { t: 'Manutenção agendada · SRV-02', c: 'text-primary' },
                    { t: 'Check-out pendente', c: 'text-muted-foreground' },
                  ].map((a) => (
                    <div key={a.t} className="flex items-center gap-2 text-xs">
                      <span className={`h-1.5 w-1.5 rounded-full ${a.c.replace('text-', 'bg-')}`} />
                      <span className="text-muted-foreground">{a.t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Asset table */}
            <div className="mt-4 rounded-xl border border-border/60 bg-background/70 shadow-soft overflow-hidden">
              <div className="grid grid-cols-12 px-4 py-2.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground border-b border-border/60">
                <div className="col-span-6">Ativo</div>
                <div className="col-span-3 hidden sm:block">Categoria</div>
                <div className="col-span-3">Status</div>
              </div>
              {assets.map((a) => (
                <div
                  key={a.name}
                  className="grid grid-cols-12 px-4 py-3 text-xs items-center border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors"
                >
                  <div className="col-span-6 truncate font-medium">{a.name}</div>
                  <div className="col-span-3 hidden sm:block text-muted-foreground">{a.cat}</div>
                  <div className="col-span-3 sm:col-span-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium ${toneMap[a.tone]}`}>
                      {a.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Chart() {
  const bars = [38, 52, 44, 61, 48, 70, 58, 76, 64, 82, 71, 90, 68, 84];
  return (
    <div className="mt-4 flex items-end gap-1.5 h-32">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-md bg-gradient-to-t from-primary/30 to-primary/80"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}
