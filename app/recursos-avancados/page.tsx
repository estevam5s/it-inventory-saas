import { SitePage, PageCard } from '@/components/site/site-page';
import { Sparkles, Workflow, Bot, GitBranch, Gauge, ShieldCheck, Plug, Cpu } from 'lucide-react';

export const metadata = { title: 'Recursos avançados · InventárioTI', description: 'IA, automações, compliance e integrações para operações de TI de grande porte.' };

export default function RecursosAvancadosPage() {
  return (
    <SitePage
      eyebrow="Recursos avançados"
      title="Para operações que não podem parar"
      subtitle="IA preditiva, automações, compliance e integrações profundas para empresas que levam TI a sério."
      crumbs={[{ label: 'Recursos avançados' }]}
      cta={{ label: 'Testar 14 dias grátis', href: '/login' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4">
        <PageCard icon="Bot" title="Assistente de IA" desc="Detecção de duplicidade, previsão de substituição, sugestões de manutenção e chat inteligente." items={['Detecção de duplicidade', 'Previsão de substituição', 'Detecção de inconsistências', 'Relatórios automáticos']} />
        <PageCard icon="Workflow" title="Automações" desc="Regras visuais que disparam alertas, e-mails, webhooks e tarefas automaticamente." items={['Alertas de garantia', 'Alertas de licença', 'Aprovações automáticas', 'Webhooks']} />
        <PageCard icon="GitBranch" title="Multiempresa & multilocal" desc="Isolamento por filial e empresa, com visão consolidada para o grupo." items={['Multiempresa', 'Multilocalização', 'Isolamento de dados', 'Consolidação']} />
        <PageCard icon="Gauge" title="Dashboards customizáveis" desc="5 modelos prontos: executivo, operacional, financeiro, auditoria, compliance." items={['Executivo', 'Operacional', 'Financeiro', 'Compliance']} />
        <PageCard icon="ShieldCheck" title="SSO & SCIM" desc="Login único via SAML, provisionamento automático e permissões granulares." items={['SAML 2.0', 'SCIM', 'Google/Microsoft', 'Permissões granulares']} />
        <PageCard icon="Plug" title="API REST & Webhooks" desc="Integre seus sistemas com API completa e eventos em tempo real." items={['API REST', 'Webhooks', 'Importadores', 'SDKs']} />
        <PageCard icon="Cpu" title="Auditoria contínua" desc="Logs imutáveis de todas as ações, exportáveis e prontos para compliance." items={['Logs imutáveis', 'Trilha completa', 'Exportação', 'Retenção 5 anos']} />
        <PageCard icon="Sparkles" title="IA preditiva" desc="Previsão de falhas, vida útil e custo total de propriedade (TCO)." items={['Previsão de falhas', 'Vida útil', 'TCO', 'ROI']} />
        <PageCard icon="ShieldCheck" title="LGPD & compliance" desc="Conformidade nativa com LGPD, GDPR e políticas de retenção configuráveis." items={['LGPD', 'GDPR', 'Retenção', 'Direito ao esquecimento']} />
      </div>
    </SitePage>
  );
}
