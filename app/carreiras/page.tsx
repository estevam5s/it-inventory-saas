import { SitePage, PageCard } from '@/components/site/site-page';
import { Briefcase, Rocket, HeartHandshake, GraduationCap, MapPin, Clock } from 'lucide-react';

export const metadata = { title: 'Carreiras · InventárioTI', description: 'Junte-se ao time que está transformando a gestão de TI na América Latina.' };

const openings = [
  { title: 'Engenheiro(a) de Software Sênior', team: 'Engenharia', location: 'Remoto · Brasil', type: 'CLT' },
  { title: 'Designer de Produto', team: 'Produto', location: 'Remoto · Brasil', type: 'CLT' },
  { title: 'Analista de Suporte SaaS', team: 'Customer Success', location: 'São Paulo', type: 'CLT' },
  { title: 'Account Executive', team: 'Vendas', location: 'Remoto · LATAM', type: 'CLT' },
  { title: 'Engenheiro(a) de Dados', team: 'Dados', location: 'Remoto · Brasil', type: 'CLT' },
];

export default function CarreirasPage() {
  return (
    <SitePage
      eyebrow="Carreiras"
      title="Venha construir o futuro da gestão de TI"
      subtitle="Procuramos pessoas movidas por resolver problemas reais. Aqui você tem autonomia, impacto direto e um time que preza por qualidade."
      crumbs={[{ label: 'Carreiras' }]}
      cta={{ label: 'Ver vagas abertas', href: '#vagas' }}
    >
      <div id="vagas" className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
        <PageCard icon="Rocket" title="Autonomia real" desc="Decisões são tomadas por quem está perto do problema. Sem hierarquia desnecessária." />
        <PageCard icon="HeartHandshake" title="Cultura de cuidado" desc="Saúde mental, flexibilidade e respeito são prioridade — não discurso, prática." />
        <PageCard icon="GraduationCap" title="Aprendizado contínuo" desc="Budget anual para cursos, livros e eventos. Você decide onde investir." />
        <PageCard icon="Briefcase" title="Equidade" desc="Participação nos resultados para todo o time, do estágio ao sênior." />
      </div>
      <h2 className="mt-14 text-xl font-semibold tracking-tight">Vagas abertas</h2>
      <div className="mt-5 space-y-3">
        {openings.map((o) => (
          <div key={o.title} data-page-anim className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border/70 bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all">
            <div>
              <p className="font-semibold">{o.title}</p>
              <p className="text-sm text-muted-foreground">{o.team}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{o.location}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{o.type}</span>
              <a href="mailto:carreiras@inventarioti.com.br" className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-primary-foreground font-medium hover:opacity-90 transition">
                Candidatar
              </a>
            </div>
          </div>
        ))}
      </div>
    </SitePage>
  );
}
