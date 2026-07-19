import { SitePage, PageCard } from '@/components/site/site-page';
import { MessageSquare, Cloud, Mail, Slack, Calendar, Github, Chrome, Database } from 'lucide-react';

export const metadata = { title: 'Integrações · InventárioTI', description: 'Integre o InventárioTI com Microsoft, Google, Slack e mais.' };

export default function IntegracoesPage() {
  return (
    <SitePage
      eyebrow="Integrações"
      title="Conecte suas ferramentas favoritas"
      subtitle="Integrações nativas com os principais sistemas corporativos, além de API REST e webhooks para casos personalizados."
      crumbs={[{ label: 'Integrações' }]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4">
        <PageCard icon="Mail" title="Microsoft 365" desc="SSO via Azure AD, sincronização de usuários e SCIM." items={['SSO Azure AD', 'SCIM', 'Teams']} />
        <PageCard icon="Chrome" title="Google Workspace" desc="Login via Google, sincronização de usuários e SSO." items={['OAuth Google', 'SSO', 'Sync']} />
        <PageCard icon="Slack" title="Slack" desc="Notificações de alertas, aprovações e relatórios direto no canal." items={['Alertas', 'Aprovações', 'Relatórios']} />
        <PageCard icon="MessageSquare" title="WhatsApp Business" desc="Alertas críticos via WhatsApp para responsáveis de TI." items={['Alertas críticos', 'Lembretes']} />
        <PageCard icon="Calendar" title="Calendário" desc="Sincronize manutenções, vencimentos e auditorias com Google/Outlook." items={['Google Calendar', 'Outlook']} />
        <PageCard icon="Github" title="Jira & ServiceNow" desc="Abertura automática de tickets a partir de alertas e divergências." items={['Jira', 'ServiceNow', 'Tickets']} />
        <PageCard icon="Cloud" title="AWS & Azure" desc="Descoberta automática de recursos em nuvem para inventário." items={['AWS', 'Azure', 'GCP']} />
        <PageCard icon="Database" title="Bancos & ERPs" desc="Sincronização com SAP, Oracle, TOTVS via conectores." items={['SAP', 'Oracle', 'TOTVS']} />
        <PageCard icon="Mail" title="API REST & Webhooks" desc="Integração customizada com qualquer sistema." items={['API REST', 'Webhooks', 'SDKs']} />
      </div>
    </SitePage>
  );
}
