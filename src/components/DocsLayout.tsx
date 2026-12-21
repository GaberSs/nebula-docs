import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { Sparkles, Menu, X, Moon, Sun, ExternalLink, Check } from 'lucide-react';
import { useDocs, ACCENTS } from '@/store';
import { NAV } from '@/nav';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

function Brand() {
  return (
    <div className="flex items-center gap-2.5 px-1">
      <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><Sparkles className="size-5" /></span>
      <div className="leading-tight">
        <p className="text-sm font-semibold">Nebula UI</p>
        <p className="text-[11px] text-muted-foreground">Design System</p>
      </div>
    </div>
  );
}

function SideNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="space-y-6">
      {NAV.map((section) => (
        <div key={section.title}>
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{section.title}</p>
          <div className="flex flex-col gap-0.5">
            {section.items.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={onNavigate}
                className={({ isActive }) => cn(
                  'rounded-md px-3 py-1.5 text-sm transition-colors',
                  isActive ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
                )}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}

function AccentPicker() {
  const { accent, setAccent } = useDocs();
  return (
    <div className="flex items-center gap-1.5">
      {ACCENTS.map((a) => (
        <button key={a.id} onClick={() => setAccent(a.id)} title={a.label} aria-label={a.label}
          className={cn('grid size-6 place-items-center rounded-full ring-2 ring-offset-2 ring-offset-background transition', accent === a.id ? 'ring-foreground' : 'ring-transparent hover:ring-border')}
          style={{ background: a.swatch }}>
          {accent === a.id && <Check className="size-3.5 text-white" />}
        </button>
      ))}
    </div>
  );
}

export function DocsLayout() {
  const { theme, toggleTheme } = useDocs();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(true)}><Menu className="size-5" /></Button>
        <div className="hidden lg:block"><Brand /></div>
        <div className="flex-1" />
        <div className="hidden items-center gap-3 sm:flex">
          <span className="text-xs text-muted-foreground">Acento</span>
          <AccentPicker />
          <span className="h-5 w-px bg-border" />
        </div>
        <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Alternar tema">
          {theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
        </Button>
        <Button variant="outline" size="sm" asChild>
          <a href="https://github.com/GaberSs/nebula-ui" target="_blank" rel="noreferrer"><ExternalLink className="size-4" /> GitHub</a>
        </Button>
      </header>

      <div className="mx-auto flex max-w-7xl">
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-border p-4 lg:block">
          <SideNav />
        </aside>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden" />
            <Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col overflow-y-auto border-r border-border bg-card p-4 lg:hidden">
              <div className="mb-4 flex items-center justify-between">
                <Brand />
                <Dialog.Close asChild><Button variant="ghost" size="icon"><X className="size-4" /></Button></Dialog.Close>
              </div>
              <div className="mb-4 flex items-center gap-2"><span className="text-xs text-muted-foreground">Acento</span><AccentPicker /></div>
              <SideNav onNavigate={() => setOpen(false)} />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        <main key={location.pathname} className="min-w-0 flex-1 px-5 py-8 sm:px-8">
          <div className="mx-auto max-w-3xl"><Outlet /></div>
        </main>
      </div>
    </div>
  );
}
