'use client';

import { SitePage } from '@/components/site/site-page';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { CheckCircle2, CalendarClock, Search, FileSpreadsheet, QrCode } from 'lucide-react';

export default function DemonstracaoPage() {
  const [sent, setSent] = useState(false);
  return (
    <SitePage
      eyebrow="Demonstração"
      title="Veja o InventárioTI em ação"
      subtitle="Agende uma demonstração guiada de 30 minutos com um especialista, ou explore a demonstração interativa agora mesmo."
      crumbs={[{ label: 'Demonstração' }]}
      cta={{ label: 'Explorar demo interativa', href: '/dashboard' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
        <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
          <h3 className="font-semibold">O que você vai ver</h3>
          <ul className="mt-4 space-y-3">
            {[
              { icon: Search, t: 'Cadastro e busca de ativos', d: 'Filtros, tags, histórico e localização em tempo real' },
              { icon: QrCode, t: 'Check-in/check-out com QR', d: 'Empréstimos e devoluções em segundos' },
              { icon: FileSpreadsheet, t: 'Relatórios & exportação', d: 'PDF, Excel e CSV com um clique' },
              { icon: CalendarClock, t: 'Alertas & automações', d: 'Garantias, licenças e manutenções no piloto automático' },
            ].map((i) => (
              <li key={i.t} data-page-anim className="flex items-start gap-3">
                <div className="grid place-items-center h-9 w-9 rounded-lg bg-primary/10 text-primary flex-shrink-0"><i.icon className="h-4 w-4" /></div>
                <div><p className="text-sm font-medium">{i.t}</p><p className="text-xs text-muted-foreground">{i.d}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <CheckCircle2 className="h-12 w-12 text-chart-2" />
              <h3 className="mt-4 text-xl font-semibold">Solicitação recebida!</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-sm">Entraremos em contato em até 1 dia útil para agendar sua demonstração.</p>
              <Button className="mt-6" variant="outline" onClick={() => setSent(false)}>Solicitar novamente</Button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <h3 className="font-semibold">Agendar demonstração</h3>
              <div><Label htmlFor="nome">Nome</Label><Input id="nome" required placeholder="Seu nome" className="mt-1.5" /></div>
              <div><Label htmlFor="email">E-mail corporativo</Label><Input id="email" type="email" required placeholder="voce@empresa.com" className="mt-1.5" /></div>
              <div><Label htmlFor="empresa">Empresa</Label><Input id="empresa" placeholder="Sua empresa" className="mt-1.5" /></div>
              <div><Label htmlFor="ativos">Volume de ativos</Label><Input id="ativos" placeholder="ex.: 500" className="mt-1.5" /></div>
              <Button type="submit" className="w-full">Solicitar demonstração</Button>
            </form>
          )}
        </div>
      </div>
    </SitePage>
  );
}
