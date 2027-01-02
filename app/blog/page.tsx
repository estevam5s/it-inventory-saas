import { SitePage } from '@/components/site/site-page';
import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';

export const metadata = { title: 'Blog · InventárioTI', description: 'Insights, novidades e melhores práticas em gestão de ativos de TI.' };

const posts = [
  { title: 'Como reduzir perdas de ativos de TI em 40%', excerpt: 'Estratégias práticas para implementar check-in/check-out e auditorias contínuas.', date: '12 jul 2026', tag: 'Gestão', read: '6 min' },
  { title: 'LGPD e inventário de TI: o que você precisa saber', excerpt: 'Como manter seu inventário em conformidade com a Lei Geral de Proteção de Dados.', date: '28 jun 2026', tag: 'Compliance', read: '8 min' },
  { title: 'QR Code vs Barcode: qual escolher?', excerpt: 'Comparativo prático para etiquetagem de ativos em ambientes corporativos.', date: '15 jun 2026', tag: 'Operação', read: '5 min' },
  { title: 'Dashboards de TI que realmente importam', excerpt: 'Os 5 indicadores que todo Head de TI deveria acompanhar diariamente.', date: '02 jun 2026', tag: 'Analytics', read: '7 min' },
  { title: 'Automações que economizam horas por semana', excerpt: 'Como usar regras automáticas para alertas de garantia e licença.', date: '20 mai 2026', tag: 'Automação', read: '6 min' },
  { title: 'Migrando de planilhas para uma plataforma SaaS', excerpt: 'Um guia passo a passo para sair do Excel sem perder dados.', date: '08 mai 2026', tag: 'Migração', read: '9 min' },
];

export default function BlogPage() {
  return (
    <SitePage
      eyebrow="Blog"
      title="Insights para quem vive de TI"
      subtitle="Artigos práticos sobre gestão de ativos, compliance e operações de TI."
      crumbs={[{ label: 'Blog' }]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
        {posts.map((p) => (
          <article key={p.title} data-page-anim className="group flex flex-col rounded-2xl border border-border/70 bg-card overflow-hidden shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300">
            <div className="aspect-[16/9] bg-gradient-to-br from-primary/15 via-primary/5 to-transparent flex items-center justify-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">{p.tag}</span>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" />{p.date}</span>
                <span>·</span><span>{p.read} de leitura</span>
              </div>
              <h3 className="mt-3 font-semibold leading-tight group-hover:text-primary transition-colors">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{p.excerpt}</p>
              <Link href="/blog" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                Ler artigo <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </SitePage>
  );
}
