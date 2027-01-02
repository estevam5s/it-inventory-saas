import { SitePage, PageCard } from '@/components/site/site-page';
import { ShieldCheck, Database, UserCheck, FileText, Bell, Trash2 } from 'lucide-react';

export const metadata = { title: 'LGPD · InventárioTI', description: 'Como o InventárioTI atende à Lei Geral de Proteção de Dados.' };

export default function LgpdPage() {
  return (
    <SitePage
      eyebrow="Compliance"
      title="LGPD: como atendemos"
      subtitle="O InventárioTI foi desenhado desde o início em conformidade com a Lei Geral de Proteção de Dados (Lei 13.709/2018)."
      crumbs={[{ label: 'LGPD' }]}
      cta={{ label: 'Falar com nosso DPO', href: '/contato', variant: 'outline' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4">
        <PageCard icon="ShieldCheck" title="Princípio da finalidade" desc="Dados são tratados apenas para propósitos legítimos e específicos, informados ao titular." />
        <PageCard icon="Database" title="Minimização de dados" desc="Coletamos apenas o estritamente necessário para a operação da plataforma." />
        <PageCard icon="UserCheck" title="Direitos do titular" desc="Acesso, correção, anonimização, portabilidade e exclusão garantidos por canal dedicado." />
        <PageCard icon="FileText" title="Contratos de processador" desc="DPA (Data Processing Agreement) disponível para clientes Enterprise." />
        <PageCard icon="Bell" title="Notificação de incidentes" desc="Comunicação ao titular e à ANPD em até 2 dias úteis após incidentes relevantes." />
        <PageCard icon="Trash2" title="Direito ao esquecimento" desc="Exclusão definitiva de dados em até 30 dias após solicitação ou encerramento da conta." />
      </div>
    </SitePage>
  );
}
