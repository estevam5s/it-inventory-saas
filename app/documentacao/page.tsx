import { SitePage, PageCard } from '@/components/site/site-page';
import { BookOpen, Terminal, Webhook, Download, Video, LifeBuoy } from 'lucide-react';

export const metadata = { title: 'Documentação · InventárioTI', description: 'Guias, tutoriais e referência para usar o InventárioTI.' };

export default function DocumentacaoPage() {
  return (
    <SitePage
      eyebrow="Documentação"
      title="Tudo o que você precisa para começar"
      subtitle="Guias passo a passo, melhores práticas e referência completa para tirar o máximo da plataforma."
      crumbs={[{ label: 'Documentação' }]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4">
        <PageCard icon="BookOpen" title="Primeiros passos" desc="Configure sua conta, importe ativos e emita etiquetas em minutos." items={['Criar conta', 'Importar planilha', 'Gerar QR Code', 'Primeiro check-in']} />
        <PageCard icon="Terminal" title="Guia de integração" desc="Conecte Microsoft, Google, Slack e sistemas via API." items={['SSO/SAML', 'Webhooks', 'API REST', 'Importadores']} />
        <PageCard icon="Video" title="Tutoriais em vídeo" desc="Aprenda com vídeos curtos e diretos ao ponto." items={['Dashboard geral', 'Auditorias', 'Relatórios', 'Automações']} />
        <PageCard icon="Webhook" title="Webhooks" desc="Receba eventos de ativos em tempo real no seu endpoint." items={['asset.created', 'asset.moved', 'license.expiring', 'maintenance.due']} />
        <PageCard icon="Download" title="Importação & exportação" desc="Modelos CSV/Excel e exportação de relatórios." items={['Modelo de ativos', 'Modelo de licenças', 'Exportar relatórios']} />
        <PageCard icon="LifeBuoy" title="Suporte" desc="Canais de ajuda e status do sistema em tempo real." items={['Central de ajuda', 'Status', 'Contato', 'SLA']} />
      </div>
    </SitePage>
  );
}
