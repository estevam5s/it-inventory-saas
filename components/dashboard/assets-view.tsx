'use client';

import { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import {
  Search, Download, Plus, QrCode, ArrowUpDown, Upload, Filter, X,
  Tag, Image, FileText, FileCheck, History, Star,
} from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { assets as allAssets, branches, Asset, AssetStatus, categories } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

const statusTone: Record<AssetStatus, string> = {
  'Em uso': 'bg-primary/10 text-primary',
  'Em manutenção': 'bg-chart-3/15 text-chart-3',
  'Disponível': 'bg-chart-2/10 text-chart-2',
  'Emprestado': 'bg-chart-4/10 text-chart-4',
  'Desativado': 'bg-muted text-muted-foreground',
  'Perdido': 'bg-destructive/10 text-destructive',
  'Descartado': 'bg-muted text-muted-foreground',
};

export function AssetsView({ filterCategory }: { filterCategory?: Asset['category'] }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | AssetStatus>('all');
  const [branchFilter, setBranchFilter] = useState<'all' | string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selected, setSelected] = useState<Asset | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const base = filterCategory ? allAssets.filter((a) => a.category === filterCategory) : allAssets;
  const filtered = base.filter((a) => {
    const q = !query || a.name.toLowerCase().includes(query.toLowerCase()) || a.tag.toLowerCase().includes(query.toLowerCase()) || a.assignee.toLowerCase().includes(query.toLowerCase()) || a.serial.toLowerCase().includes(query.toLowerCase());
    const s = statusFilter === 'all' || a.status === statusFilter;
    const b = branchFilter === 'all' || a.branch === branchFilter;
    return q && s && b;
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const rows = rootRef.current?.querySelectorAll<HTMLElement>('[data-row]');
    if (rows) anime({ targets: rows, opacity: [0, 1], translateX: [-12, 0], duration: 500, delay: anime.stagger(40), easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, [filtered.length]);

  return (
    <div ref={rootRef}>
      <PageHeader
        title={filterCategory ? `${filterCategory}s` : 'Todos os ativos'}
        description={`${filtered.length} ativos encontrados · CRUD completo, importação e etiquetas`}
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Upload className="h-4 w-4 mr-1.5" /> Importar CSV</Button>
            <Button size="sm" className="shadow-soft group"><Plus className="h-4 w-4 mr-1.5 transition-transform group-hover:rotate-90" /> Novo ativo</Button>
          </div>
        }
      />

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 h-10 text-sm flex-1 max-w-md">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por nome, tag, série ou responsável…" className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground" />
        </div>
        <div className="flex items-center gap-2">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)} className="h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none">
            <option value="all">Todos os status</option>
            {Object.keys(statusTone).map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)} className="h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none">
            <option value="all">Todas as filiais</option>
            {branches.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => setShowFilters((v) => !v)}><Filter className="h-4 w-4" /></Button>
          <Button variant="outline" size="icon" className="h-10 w-10"><Download className="h-4 w-4" /></Button>
        </div>
      </div>

      {showFilters && (
        <div className="mb-5 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {['Crítico apenas','Com garantia vencendo','Sem responsável','Com tags personalizadas'].map((f) => (
            <label key={f} className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
              <input type="checkbox" className="rounded border-border" /> {f}
            </label>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden overflow-x-auto">
        <table className="w-full text-sm min-w-[900px]">
          <thead>
            <tr className="border-b border-border/60 text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-medium"><span className="inline-flex items-center gap-1">Ativo <ArrowUpDown className="h-3 w-3" /></span></th>
              <th className="px-4 py-3 font-medium">Categoria</th>
              <th className="px-4 py-3 font-medium">Responsável</th>
              <th className="px-4 py-3 font-medium">Filial</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Valor atual</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
              <tr key={a.id} data-row onClick={() => setSelected(a)} className="border-b border-border/40 last:border-0 hover:bg-muted/40 transition-colors cursor-pointer">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {a.critical && <Star className="h-3.5 w-3.5 text-chart-3 fill-current" />}
                    <div><p className="font-medium">{a.name}</p><p className="text-[11px] text-muted-foreground">{a.tag} · {a.serial}</p></div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{a.category}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.assignee}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.branch}</td>
                <td className="px-4 py-3"><span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium ${statusTone[a.status]}`}>{a.status}</span></td>
                <td className="px-4 py-3 text-right font-medium">R$ {a.currentValue.toLocaleString('pt-BR')}</td>
                <td className="px-4 py-3 text-right"><button className="grid place-items-center h-8 w-8 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors"><QrCode className="h-4 w-4" /></button></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-12 text-center text-sm text-muted-foreground">Nenhum ativo encontrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Detail drawer */}
      {selected && <AssetDrawer asset={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function AssetDrawer({ asset, onClose }: { asset: Asset; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current, translateX: ['100%', '0%'], duration: 400, easing: 'cubicBezier(0.16, 1, 0.3, 1)' });
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div ref={ref} className="relative w-full max-w-md h-full bg-card border-l border-border shadow-float overflow-y-auto">
        <div className="sticky top-0 glass border-b border-border px-5 h-14 flex items-center justify-between">
          <p className="text-sm font-semibold">Detalhes do ativo</p>
          <button onClick={onClose} className="grid place-items-center h-8 w-8 rounded-lg hover:bg-muted"><X className="h-4 w-4" /></button>
        </div>
        <div className="p-5 space-y-5">
          <div className="flex items-center gap-3">
            <div className="grid place-items-center h-14 w-14 rounded-2xl bg-primary/10 text-primary"><QrCode className="h-7 w-7" /></div>
            <div><h2 className="text-lg font-semibold">{asset.name}</h2><p className="text-xs text-muted-foreground">{asset.tag} · {asset.serial}</p></div>
          </div>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium ${statusTone[asset.status]}`}>{asset.status}</span>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <Info label="Categoria" value={asset.category} />
            <Info label="Subcategoria" value={asset.subcategory || '—'} />
            <Info label="Marca" value={asset.brand} />
            <Info label="Modelo" value={asset.model} />
            <Info label="Fabricante" value={asset.manufacturer} />
            <Info label="Código interno" value={asset.internalCode} />
            <Info label="Código de barras" value={asset.barcode} />
            <Info label="Responsável" value={asset.assignee} />
            <Info label="Filial" value={asset.branch} />
            <Info label="Departamento" value={asset.department} />
            <Info label="Sala" value={asset.room} />
            <Info label="Localização" value={asset.location} />
            <Info label="Data de compra" value={asset.purchaseDate} />
            <Info label="Valor de aquisição" value={`R$ ${asset.purchaseValue.toLocaleString('pt-BR')}`} />
            <Info label="Valor atual" value={`R$ ${asset.currentValue.toLocaleString('pt-BR')}`} />
            <Info label="Fim da garantia" value={asset.warrantyEnd} />
          </div>

          {asset.tags.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1"><Tag className="h-3 w-3" /> Tags</p>
              <div className="flex flex-wrap gap-1.5">{asset.tags.map((t) => <span key={t} className="text-[11px] px-2 py-0.5 rounded-md bg-primary/10 text-primary">{t}</span>)}</div>
            </div>
          )}

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Anexos</p>
            <div className="grid grid-cols-2 gap-2">
              {[{ icon: Image, label: 'Foto' }, { icon: FileText, label: 'Nota fiscal' }, { icon: FileCheck, label: 'Manual' }, { icon: FileText, label: 'Contrato' }].map((a) => (
                <div key={a.label} className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/60 p-2.5 text-xs hover:border-primary/30 cursor-pointer transition-colors">
                  <a.icon className="h-4 w-4 text-muted-foreground" /> {a.label}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1"><History className="h-3 w-3" /> Histórico</p>
            <div className="space-y-2 text-xs">
              {[{ t: 'Check-out para ' + asset.assignee, d: '2024-05-12' }, { t: 'Cadastrado por Ana Prado', d: '2024-01-15' }].map((h, i) => (
                <div key={i} className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" /><div><p>{h.t}</p><p className="text-[11px] text-muted-foreground">{h.d}</p></div></div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button size="sm" className="flex-1 shadow-soft">Editar</Button>
            <Button variant="outline" size="sm" className="flex-1">Gerar etiqueta</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return <div><p className="text-[11px] text-muted-foreground">{label}</p><p className="font-medium">{value}</p></div>;
}
