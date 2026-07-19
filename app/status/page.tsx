import { SitePage } from '@/components/site/site-page';
import { CheckCircle2, AlertTriangle, Wrench, Clock } from 'lucide-react';

export const metadata = { title: 'Status · InventárioTI', description: 'Status em tempo real dos serviços do InventárioTI.' };

const services = [
  { name: 'Dashboard & API', status: 'ok', uptime: '99,98%' },
  { name: 'Check-in/Check-out', status: 'ok', uptime: '99,99%' },
  { name: 'Relatórios & exportação', status: 'ok', uptime: '99,97%' },
  { name: 'Integrações (Microsoft/Google)', status: 'degraded', uptime: '99,85%' },
  { name: 'Notificações (e-mail/WhatsApp)', status: 'ok', uptime: '99,95%' },
];

const incidents = [
  { date: '15 jul 2026', title: 'Latência intermitente em integrações Microsoft', level: 'degraded', resolved: true },
  { date: '02 jul 2026', title: 'Manutenção programada — exportação de relatórios', level: 'maintenance', resolved: true },
];

export default function StatusPage() {
  return (
    <SitePage
      eyebrow="Status"
      title="Status dos serviços"
      subtitle="Monitoramento em tempo real da disponibilidade e incidentes da plataforma."
      crumbs={[{ label: 'Status' }]}
    >
      <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-soft mt-4">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-chart-2 opacity-75" /><span className="relative inline-flex rounded-full h-3 w-3 bg-chart-2" /></span>
          <p className="text-sm font-medium">Todos os sistemas operacionais</p>
        </div>
        <div className="mt-6 space-y-3">
          {services.map((s) => (
            <div key={s.name} data-page-anim className="flex items-center justify-between rounded-lg border border-border/60 bg-background/60 p-4">
              <div className="flex items-center gap-3">
                {s.status === 'ok' ? <CheckCircle2 className="h-5 w-5 text-chart-2" /> : <AlertTriangle className="h-5 w-5 text-chart-4" />}
                <span className="text-sm font-medium">{s.name}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>{s.uptime} uptime</span>
                <span className={`px-2 py-1 rounded-md font-medium ${s.status === 'ok' ? 'bg-chart-2/10 text-chart-2' : 'bg-chart-4/10 text-chart-4'}`}>
                  {s.status === 'ok' ? 'Operacional' : 'Degradado'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <h3 className="mt-10 text-lg font-semibold">Histórico de incidentes</h3>
      <div className="mt-4 space-y-3">
        {incidents.map((i) => (
          <div key={i.title} data-page-anim className="rounded-xl border border-border/70 bg-card p-5 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                {i.level === 'maintenance' ? <Wrench className="h-5 w-5 text-chart-4" /> : <AlertTriangle className="h-5 w-5 text-chart-4" />}
                <div>
                  <p className="text-sm font-medium">{i.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 inline-flex items-center gap-1.5"><Clock className="h-3 w-3" />{i.date}</p>
                </div>
              </div>
              {i.resolved && <span className="text-xs font-medium text-chart-2 inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" />Resolvido</span>}
            </div>
          </div>
        ))}
      </div>
    </SitePage>
  );
}
