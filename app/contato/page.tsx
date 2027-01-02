'use client';

import { useState } from 'react';
import { SitePage } from '@/components/site/site-page';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, MessageCircle, CheckCircle2 } from 'lucide-react';

export default function ContatoPage() {
  const [sent, setSent] = useState(false);
  return (
    <SitePage
      eyebrow="Contato"
      title="Fale com nosso time"
      subtitle="Seja para tirar dúvidas, solicitar demonstração ou conversar sobre implementação — estamos aqui para ajudar."
      crumbs={[{ label: 'Contato' }]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
        <div className="space-y-4">
          {[
            { icon: Mail, label: 'E-mail', value: 'contato@inventarioti.com.br' },
            { icon: Phone, label: 'Telefone', value: '+55 11 4000-0000' },
            { icon: MapPin, label: 'Endereço', value: 'São Paulo, Brasil' },
            { icon: MessageCircle, label: 'WhatsApp', value: '+55 11 90000-0000' },
          ].map((c) => (
            <div key={c.label} data-page-anim className="flex items-start gap-3 rounded-xl border border-border/70 bg-card p-4 shadow-soft">
              <div className="grid place-items-center h-10 w-10 rounded-lg bg-primary/10 text-primary flex-shrink-0"><c.icon className="h-5 w-5" /></div>
              <div><p className="text-xs text-muted-foreground uppercase tracking-wider">{c.label}</p><p className="text-sm font-medium mt-0.5">{c.value}</p></div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-2 rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <CheckCircle2 className="h-12 w-12 text-chart-2" />
              <h3 className="mt-4 text-xl font-semibold">Mensagem enviada!</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-sm">Recebemos sua mensagem e nosso time responderá em até 1 dia útil.</p>
              <Button className="mt-6" variant="outline" onClick={() => setSent(false)}>Enviar outra mensagem</Button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><Label htmlFor="nome">Nome</Label><Input id="nome" required placeholder="Seu nome" className="mt-1.5" /></div>
                <div><Label htmlFor="email">E-mail corporativo</Label><Input id="email" type="email" required placeholder="voce@empresa.com" className="mt-1.5" /></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><Label htmlFor="empresa">Empresa</Label><Input id="empresa" placeholder="Sua empresa" className="mt-1.5" /></div>
                <div><Label htmlFor="ativos">Volume de ativos</Label><Input id="ativos" placeholder="ex.: 500" className="mt-1.5" /></div>
              </div>
              <div><Label htmlFor="msg">Mensagem</Label><Textarea id="msg" required placeholder="Como podemos ajudar?" className="mt-1.5" rows={5} /></div>
              <Button type="submit" className="w-full sm:w-auto">Enviar mensagem</Button>
            </form>
          )}
        </div>
      </div>
    </SitePage>
  );
}
