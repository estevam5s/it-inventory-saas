'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';
import {
  Cpu, ShieldCheck, Wrench, ArrowLeftRight, TrendingUp, AlertTriangle,
  Package, Activity, ArrowUpRight, ArrowDownRight, Boxes, CalendarClock,
  DollarSign, CheckCircle2, Radio,
} from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import {
  assets, movements, alerts, licenses, timeline, inventoryScore, branches, departments,
} from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const statusCount = (s: string) => assets.filter((a) => a.status === s).length;

const kpis = [
  { label: 'Ativos totais', value: '1.284', delta: '+3,2%', up: true, icon: Cpu, tone: 'text-primary bg-primary/10' },
  { label: 'Em uso', value: String(statusCount('Em uso')), delta: '+1,8%', up: true, icon: Package, tone: 'text-chart-2 bg-chart-2/10' },
  { label: 'Disponíveis', value: String(statusCount('Disponível')), delta: '+4', up: true, icon: CheckCircle2, tone: 'text-chart-2 bg-chart-2/10' },
  { label: 'Emprestados', value: String(statusCount('Emprestado')), delta: '+1', up: true, icon: ArrowLeftRight, tone: 'text-chart-4 bg-chart-4/10' },
  { label: 'Em manutenção', value: String(statusCount('Em manutenção')), delta: '-12%', up: false, icon: Wrench, tone: 'text-chart-3 bg-chart-3/15' },
  { label: 'Desativados', value: String(statusCount('Desativado')), delta: '0', up: false, icon: Boxes, tone: 'text-muted-foreground bg-muted' },
  { label: 'Perdidos', value: String(statusCount('Perdido')), delta: '+1', up: false, icon: AlertTriangle, tone: 'text-destructive bg-destructive/10' },
  { label: 'Descartados', value: String(statusCount('Descartado')), delta: '0', up: false, icon: Boxes, tone: 'text-muted-foreground bg-muted' },
];

const timelineIcon: Record<string, typeof Cpu> = {
  movimentacao: ArrowLeftRight,
  manutencao: Wrench,
  alerta: AlertTriangle,
  cadastro: Cpu,
  licenca: ShieldCheck,
  auditoria: CheckCircle2,
};

const timelineTone: Record<string, string> = {
  movimentacao: 'bg-primary/10 text-primary',
  manutencao: 'bg-chart-3/15 text-chart-3',
  alerta: 'bg-chart-4/10 text-chart-4',
  cadastro: 'bg-chart-2/10 text-chart-2',
  licenca: 'bg-primary/10 text-primary',
  auditoria: 'bg-muted text-muted-foreground',
};

export default function DashboardPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const root = rootRef.current;
    if (!root) return;

    anime({
      targets: root.querySelectorAll('[data-anim="kpi"]'),
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 600,
      delay: anime.stagger(60),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
    anime({
      targets: root.querySelectorAll('[data-anim="panel"]'),
      opacity: [0, 1],
      translateY: [28, 0],
      scale: [0.98, 1],
      duration: 800,
      delay: anime.stagger(120, { start: 200 }),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    });
    const bars = root.querySelectorAll<HTMLElement>('[data-bar]');
    bars.forEach((b) => {
      const h = parseFloat(b.dataset.h || '0');
      anime({ targets: b, height: ['0%', `${h}%`], duration: 1000, delay: anime.stagger(40, { start: 400 }), easing: 'easeOutExpo' });
    });
    const fills = root.querySelectorAll<HTMLElement>('[data-fill]');
    fills.forEach((f) => {
      const w = parseFloat(f.dataset.w || '0');
      anime({ targets: f, width: ['0%', `${w}%`], duration: 900, delay: anime.stagger(80, { start: 500 }), easing: 'easeOutExpo' });
    });
  }, []);

  const totalValue = assets.reduce((s, a) => s + a.currentValue, 0);
  const totalPurchase = assets.reduce((s, a) => s + a.purchaseValue, 0);
  const depreciation = totalPurchase - totalValue;
  const maintCost = 2050;
  const warrantySoon = assets.filter((a) => {
    const days = (new Date(a.warrantyEnd).getTime() - new Date('2024-05-12').getTime()) / 86400000;
    return days >= 0 && days <= 60;
  }).length;
  const licenseSoon = licenses.filter((l) => l.status === 'Expirando').length;

  const byCategory = categories.map((c) => ({ label: c, count: assets.filter((a) => a.category === c).length }));
  const byDept = departments.map((d) => ({ label: d, count: assets.filter((a) => a.department === d).length }));
  const byBranch = branches.map((b) => ({ label: b, count: assets.filter((a) => a.branch === b).length }));

  return (
    <div ref={rootRef}>
      <PageHeader
        title="Dashboard Geral"
        description="Visão geral completa do patrimônio de TI · Filial São Paulo"
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="group">
              <Radio className="h-4 w-4 mr-1.5 text-chart-2 animate-pulse" /> Tempo real
            </Button>
            <Button size="sm" className="shadow-soft group">
              <ArrowLeftRight className="h-4 w-4 mr-1.5" /> Nova movimentação
            </Button>
          </div>
        }
      />

      {/* KPIs grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} data-anim="kpi" className="rounded-2xl border border-border bg-card p-4 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className={`grid place-items-center h-9 w-9 rounded-xl ${k.tone}`}><k.icon className="h-[18px] w-[18px]" /></div>
              <span className={`text-[11px] flex items-center gap-0.5 font-medium ${k.up ? 'text-chart-2' : 'text-chart-3'}`}>
                {k.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}{k.delta}
              </span>
            </div>
            <p className="mt-2.5 text-xl font-semibold tracking-tight">{k.value}</p>
            <p className="text-[11px] text-muted-foreground">{k.label}</p>
          </div>
        ))}
      </div>

      {/* Patrimony + scores */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div data-anim="panel" className="lg:col-span-2 rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold">Patrimônio & depreciação</p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Metric label="Valor total" value={`R$ ${(totalValue/1000).toFixed(0)}k`} icon={DollarSign} />
            <Metric label="Aquisição" value={`R$ ${(totalPurchase/1000).toFixed(0)}k`} icon={TrendingUp} />
            <Metric label="Depreciação" value={`R$ ${(depreciation/1000).toFixed(0)}k`} icon={ArrowDownRight} />
            <Metric label="Manut. (mês)" value={`R$ ${maintCost.toLocaleString('pt-BR')}`} icon={Wrench} />
          </div>
          <div className="mt-4 space-y-3">
            <ScoreBar label="Score de qualidade do inventário" value={inventoryScore} tone="bg-chart-2" />
            <ScoreBar label="Conformidade & compliance" value={94} tone="bg-primary" />
          </div>
        </div>

        <div data-anim="panel" className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-3">Vencimentos próximos</p>
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/60 p-3">
              <div className="grid place-items-center h-9 w-9 rounded-lg bg-chart-3/15 text-chart-3"><CalendarClock className="h-4 w-4" /></div>
              <div><p className="text-xs font-medium">Garantias em 60 dias</p><p className="text-lg font-semibold">{warrantySoon}</p></div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/60 p-3">
              <div className="grid place-items-center h-9 w-9 rounded-lg bg-chart-4/10 text-chart-4"><ShieldCheck className="h-4 w-4" /></div>
              <div><p className="text-xs font-medium">Licenças expirando</p><p className="text-lg font-semibold">{licenseSoon}</p></div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/60 p-3">
              <div className="grid place-items-center h-9 w-9 rounded-lg bg-destructive/10 text-destructive"><AlertTriangle className="h-4 w-4" /></div>
              <div><p className="text-xs font-medium">Alertas críticos</p><p className="text-lg font-semibold">{alerts.filter(a=>a.level==='critical').length}</p></div>
            </div>
          </div>
        </div>

        <div data-anim="panel" className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-3">Distribuição por categoria</p>
          <div className="space-y-2.5">
            {byCategory.map((c) => (
              <div key={c.label}>
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="text-muted-foreground">{c.label}</span><span className="font-medium">{c.count}</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div data-fill data-w={(c.count / 4) * 100} className="h-full rounded-full bg-primary" style={{ width: '0%' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart + timeline */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div data-anim="panel" className="lg:col-span-2 rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div><p className="text-sm font-semibold">Movimentações · 30 dias</p><p className="text-xs text-muted-foreground">Check-ins, check-outs e transferências</p></div>
            <span className="text-xs text-muted-foreground flex items-center gap-1"><Activity className="h-3.5 w-3.5 text-primary" /> Tempo real</span>
          </div>
          <div className="flex items-end gap-1.5 h-44">
            {chartData.map((h, i) => (
              <div key={i} data-bar data-h={h} className="flex-1 rounded-t-md bg-gradient-to-t from-primary/30 to-primary/80 min-h-[2px]" style={{ height: '0%' }} />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
            <span>01/05</span><span>10/05</span><span>20/05</span><span>30/05</span>
          </div>
        </div>

        <div data-anim="panel" className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-3">Timeline de atividades</p>
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {timeline.map((t) => {
              const Icon = timelineIcon[t.type];
              return (
                <div key={t.id} className="flex items-start gap-3">
                  <div className={`grid place-items-center h-8 w-8 rounded-lg flex-shrink-0 ${timelineTone[t.type]}`}><Icon className="h-4 w-4" /></div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium leading-snug">{t.title}</p>
                    <p className="text-[11px] text-muted-foreground">{t.user} · {t.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dept + branch + recent */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div data-anim="panel" className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-3">Por departamento</p>
          <div className="space-y-2.5">
            {byDept.map((d) => (
              <div key={d.label}>
                <div className="flex items-center justify-between text-[11px] mb-1"><span className="text-muted-foreground">{d.label}</span><span className="font-medium">{d.count}</span></div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden"><div data-fill data-w={(d.count/5)*100} className="h-full rounded-full bg-chart-2" style={{width:'0%'}} /></div>
              </div>
            ))}
          </div>
        </div>
        <div data-anim="panel" className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold mb-3">Por filial</p>
          <div className="space-y-2.5">
            {byBranch.map((b) => (
              <div key={b.label}>
                <div className="flex items-center justify-between text-[11px] mb-1"><span className="text-muted-foreground">{b.label}</span><span className="font-medium">{b.count}</span></div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden"><div data-fill data-w={(b.count/6)*100} className="h-full rounded-full bg-chart-4" style={{width:'0%'}} /></div>
              </div>
            ))}
          </div>
        </div>
        <div data-anim="panel" className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden">
          <div className="flex items-center justify-between p-5 pb-3"><p className="text-sm font-semibold">Últimas movimentações</p><a href="/dashboard/movimentacoes" className="text-xs text-primary hover:underline">Ver todas</a></div>
          <div className="divide-y divide-border/60">
            {movements.slice(0,5).map((m) => (
              <div key={m.id} className="grid grid-cols-12 gap-2 px-5 py-2.5 text-xs items-center hover:bg-muted/40 transition-colors">
                <div className="col-span-6"><p className="font-medium truncate">{m.assetName}</p><p className="text-[11px] text-muted-foreground">{m.assetTag}</p></div>
                <div className="col-span-3 hidden sm:block text-muted-foreground">{m.type}</div>
                <div className="col-span-3 sm:col-span-3 text-muted-foreground truncate">{m.to}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, icon: Icon }: { label: string; value: string; icon: typeof Cpu }) {
  return (
    <div className="rounded-xl border border-border/60 bg-background/60 p-3">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <p className="mt-1.5 text-sm font-semibold">{value}</p>
      <p className="text-[11px] text-muted-foreground">{label}</p>
    </div>
  );
}

function ScoreBar({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1"><span className="text-muted-foreground">{label}</span><span className="font-semibold">{value}/100</span></div>
      <div className="h-2 rounded-full bg-muted overflow-hidden"><div data-fill data-w={value} className={`h-full rounded-full ${tone}`} style={{width:'0%'}} /></div>
    </div>
  );
}

const chartData = [38,52,44,61,48,70,58,76,64,82,71,90,68,84,55,72,63,81,69,88,74,92,66,79,58,85,71,89,76,94];
const categories = ['Notebook','Servidor','Rede','Periférico','Software','Monitor','Impressora','Desktop'];
