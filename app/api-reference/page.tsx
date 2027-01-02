import { SitePage } from '@/components/site/site-page';
import { Code2 } from 'lucide-react';

export const metadata = { title: 'API Reference · InventárioTI', description: 'Referência completa da API REST do InventárioTI.' };

const endpoints = [
  { method: 'GET', path: '/v1/assets', desc: 'Listar ativos com filtros e paginação' },
  { method: 'POST', path: '/v1/assets', desc: 'Criar um novo ativo' },
  { method: 'GET', path: '/v1/assets/{id}', desc: 'Detalhes de um ativo' },
  { method: 'PATCH', path: '/v1/assets/{id}', desc: 'Atualizar campos de um ativo' },
  { method: 'DELETE', path: '/v1/assets/{id}', desc: 'Remover um ativo' },
  { method: 'GET', path: '/v1/movements', desc: 'Histórico de movimentações' },
  { method: 'POST', path: '/v1/movements', desc: 'Registrar check-in/check-out' },
  { method: 'GET', path: '/v1/licenses', desc: 'Listar licenças e assinaturas' },
  { method: 'GET', path: '/v1/reports/{type}', desc: 'Gerar relatório (pdf/xlsx/csv)' },
  { method: 'POST', path: '/v1/webhooks', desc: 'Cadastrar endpoint de webhook' },
];

export default function ApiPage() {
  return (
    <SitePage
      eyebrow="API Reference"
      title="API REST do InventárioTI"
      subtitle="Integre seus sistemas com nossa API REST. Autenticação por API key, respostas em JSON e rate limit generoso."
      crumbs={[{ label: 'API Reference' }]}
    >
      <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-soft mt-4">
        <div className="flex items-center gap-2 mb-4"><Code2 className="h-5 w-5 text-primary" /><h3 className="font-semibold">Autenticação</h3></div>
        <pre className="text-xs font-mono bg-background border border-border rounded-lg p-4 overflow-x-auto"><code>{`curl https://api.inventarioti.com.br/v1/assets \\
  -H "Authorization: Bearer inv_live_sk_..."`}</code></pre>
      </div>
      <h3 className="mt-10 text-lg font-semibold">Endpoints</h3>
      <div className="mt-4 space-y-2">
        {endpoints.map((e) => (
          <div key={e.path} data-page-anim className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-lg border border-border/70 bg-card p-4 shadow-soft">
            <span className={`text-[10px] font-bold px-2 py-1 rounded-md w-fit ${e.method === 'GET' ? 'bg-blue-500/10 text-blue-500' : e.method === 'POST' ? 'bg-emerald-500/10 text-emerald-500' : e.method === 'PATCH' ? 'bg-amber-500/10 text-amber-500' : 'bg-rose-500/10 text-rose-500'}`}>{e.method}</span>
            <code className="text-sm font-mono">{e.path}</code>
            <span className="text-sm text-muted-foreground sm:ml-auto">{e.desc}</span>
          </div>
        ))}
      </div>
    </SitePage>
  );
}
