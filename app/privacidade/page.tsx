import { SitePage } from '@/components/site/site-page';
import { ShieldCheck, Lock, Database, UserCheck, FileText, Mail } from 'lucide-react';

export const metadata = { title: 'Privacidade · InventárioTI', description: 'Política de privacidade do InventárioTI.' };

const sections = [
  { icon: Database, title: 'Dados coletados', desc: 'Coletamos apenas dados necessários para operação da plataforma: nome, e-mail corporativo, dados de ativos e logs de auditoria.' },
  { icon: UserCheck, title: 'Base legal', desc: 'Tratamos dados com base no consentimento, execução de contrato e cumprimento de obrigações legais, conforme a LGPD.' },
  { icon: Lock, title: 'Segurança', desc: 'Criptografia em trânsito (TLS 1.3) e em repouso (AES-256). Backups automáticos e acesso restrito por papéis.' },
  { icon: FileText, title: 'Retenção', desc: 'Mantemos logs de auditoria por 5 anos e dados de ativos enquanto a conta estiver ativa. Exclusão definitiva em 30 dias após encerramento.' },
  { icon: ShieldCheck, title: 'Seus direitos', desc: 'Acesso, correção, portabilidade e exclusão. Solicitações via nosso canal dedicado de privacidade.' },
  { icon: Mail, title: 'Contato do DPO', desc: 'Para qualquer dúvida sobre privacidade, escreva para privacidade@inventarioti.com.br.' },
];

export default function PrivacidadePage() {
  return (
    <SitePage
      eyebrow="Legal"
      title="Política de Privacidade"
      subtitle="Sua privacidade é prioridade. Tratamos seus dados com transparência e segurança, em conformidade com a LGPD."
      crumbs={[{ label: 'Privacidade' }]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
        {sections.map((s) => (
          <div key={s.title} data-page-anim className="rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
            <div className="grid place-items-center h-11 w-11 rounded-xl bg-primary/10 text-primary"><s.icon className="h-5 w-5" /></div>
            <h3 className="mt-4 font-semibold">{s.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-xs text-muted-foreground">Última atualização: julho de 2026.</p>
    </SitePage>
  );
}
