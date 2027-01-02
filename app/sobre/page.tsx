import { SitePage, PageCard } from '@/components/site/site-page';

export const metadata = { title: 'Sobre nós · InventárioTI', description: 'Conheça a missão, visão e time por trás do InventárioTI.' };

const stats = [
  { icon: 'Users', label: 'Clientes ativos', value: '2.400+' },
  { icon: 'TrendingUp', label: 'Ativos gerenciados', value: '1,8M' },
  { icon: 'Award', label: 'NPS', value: '72' },
  { icon: 'Target', label: 'Uptime', value: '99,9%' },
];

export default function SobrePage() {
  return (
    <SitePage
      eyebrow="Sobre nós"
      title="Organizamos o caos de TI em operações auditáveis"
      subtitle="Nascemos da dor real de departamentos de TI que viviam entre planilhas, e-mails e perdas sem explicação. Hoje ajudamos milhares de empresas a terem controle total sobre seus ativos."
      crumbs={[{ label: 'Sobre nós' }]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4">
        <PageCard icon="Target" title="Missão" desc="Dar visibilidade total e auditoria contínua sobre cada ativo de TI, eliminando perdas e retrabalho." />
        <PageCard icon="Eye" title="Visão" desc="Ser a plataforma de inventário de TI mais confiável e fácil de usar da América Latina." />
        <PageCard icon="Heart" title="Valores" desc="Transparência, simplicidade e obsessão por resolver problemas reais de quem trabalha com TI." />
      </div>
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-5">
        {stats.map((s) => (
          <div key={s.label} data-page-anim className="rounded-2xl border border-border/70 bg-card p-6 text-center shadow-soft">
            <p className="text-3xl font-semibold tracking-tight">{s.value}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </SitePage>
  );
}
