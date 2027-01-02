'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { SectionHeading } from './section-heading';

const faqs = [
  {
    q: 'Como funciona o período gratuito?',
    a: 'Você pode testar todos os recursos por 14 dias sem cartão de crédito. Ao final, escolhe o plano ideal para o tamanho da sua operação.',
  },
  {
    q: 'É possível importar meus ativos existentes?',
    a: 'Sim. Você pode importar via planilhas CSV/Excel, integrar com Active Directory ou usar nossa API para migração assistida.',
  },
  {
    q: 'O sistema atende múltiplas filiais?',
    a: 'Sim. O InventárioTI suporta multi-filial com isolamento por unidade, relatórios consolidados e permissões por localidade.',
  },
  {
    q: 'Como funciona a geração de QR Codes e etiquetas?',
    a: 'Cada ativo recebe automaticamente um QR Code e código de barras. Você imprime etiquetas em modelos prontos para impressoras térmicas ou comuns.',
  },
  {
    q: 'Os dados estão seguros?',
    a: 'Sim. Usamos criptografia em trânsito e em repouso, backups automáticos, SSO/SAML e conformidade com a LGPD. Auditoria completa de acessos.',
  },
  {
    q: 'Existe integração com Microsoft, Google e Slack?',
    a: 'Sim. Temos integrações nativas com Microsoft 365, Google Workspace, Slack, Teams, Jira, Azure, AWS e Okta, além de API REST e Webhooks.',
  },
  {
    q: 'Posso cancelar quando quiser?',
    a: 'Sim. Não há fidelidade. Você pode cancelar ou trocar de plano a qualquer momento diretamente no painel.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Perguntas frequentes"
          subtitle="Tudo o que você precisa saber antes de começar."
        />
        <div className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-border/60">
                <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
