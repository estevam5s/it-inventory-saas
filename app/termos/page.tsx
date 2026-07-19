import { SitePage } from '@/components/site/site-page';
import { FileText, CreditCard, ShieldCheck, Gavel } from 'lucide-react';

export const metadata = { title: 'Termos de Uso · InventárioTI', description: 'Termos e condições de uso da plataforma InventárioTI.' };

const sections = [
  { icon: FileText, title: '1. Aceitação dos termos', desc: 'Ao usar a plataforma você concorda com estes termos. Se não concordar, não utilize o serviço.' },
  { icon: CreditCard, title: '2. Assinatura e cobrança', desc: 'Planos são cobrados mensalmente ou anualmente. Reembolsos em até 7 dias conforme o código de defesa do consumidor.' },
  { icon: ShieldCheck, title: '3. Uso aceitável', desc: 'É proibido usar a plataforma para atividades ilícitas, violar direitos de terceiros ou tentar comprometer a segurança.' },
  { icon: Gavel, title: '4. Responsabilidade', desc: 'O serviço é fornecido "como está". Não nos responsabilizamos por perdas indiretas decorrentes do uso indevido.' },
];

export default function TermosPage() {
  return (
    <SitePage
      eyebrow="Legal"
      title="Termos de Uso"
      subtitle="As regras claras para uso da plataforma. Leia com atenção antes de continuar."
      crumbs={[{ label: 'Termos' }]}
    >
      <div className="space-y-4 mt-4">
        {sections.map((s) => (
          <div key={s.title} data-page-anim className="rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
            <div className="flex items-start gap-4">
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-primary/10 text-primary flex-shrink-0"><s.icon className="h-5 w-5" /></div>
              <div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-10 text-xs text-muted-foreground">Última atualização: julho de 2026.</p>
    </SitePage>
  );
}
