'use client';

import { Menu, Bell, Search, Plus, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Topbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-20 h-16 glass border-b border-border flex items-center gap-3 px-4 sm:px-6">
      <button
        onClick={onMenu}
        className="lg:hidden grid place-items-center h-9 w-9 rounded-lg hover:bg-muted"
        aria-label="Abrir menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden sm:flex items-center gap-2 rounded-lg border border-border bg-background px-2.5 h-9 text-xs text-muted-foreground flex-1 max-w-md">
        <Search className="h-4 w-4" />
        <input
          placeholder="Buscar ativos, colaboradores, licenças…"
          className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
        />
        <kbd className="text-[10px] rounded border border-border px-1 py-0.5">⌘K</kbd>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Button size="sm" className="hidden sm:flex shadow-soft group">
          <Plus className="h-4 w-4 mr-1 transition-transform group-hover:rotate-90" />
          Novo ativo
        </Button>
        <button
          className="relative grid place-items-center h-9 w-9 rounded-lg hover:bg-muted"
          aria-label="Notificações"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive" />
        </button>
        <button className="flex items-center gap-2 rounded-lg hover:bg-muted pl-1 pr-2 h-9">
          <div className="grid place-items-center h-7 w-7 rounded-full bg-primary/15 text-primary text-[11px] font-semibold">
            MC
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground hidden sm:block" />
        </button>
      </div>
    </header>
  );
}
