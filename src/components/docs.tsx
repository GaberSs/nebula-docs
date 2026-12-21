import { useState, type ReactNode } from 'react';
import { Check, Copy, Code2 } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export function PageIntro({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return (
    <header className="mb-8 border-b border-border pb-6">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 text-muted-foreground">{description}</p>
      {children}
    </header>
  );
}

export function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="mb-10 scroll-mt-20">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function CodeBlock({ code, className }: { code: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success('Código copiado');
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error('Não foi possível copiar');
    }
  };
  return (
    <div className={cn('group relative overflow-hidden rounded-lg border border-border bg-muted/40', className)}>
      <button onClick={copy} aria-label="Copiar código"
        className="absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-md border border-border bg-background text-muted-foreground opacity-0 transition hover:text-foreground group-hover:opacity-100">
        {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
      </button>
      <pre className="overflow-x-auto p-4 text-xs leading-relaxed"><code>{code}</code></pre>
    </div>
  );
}

/** Preview do componente ao vivo + o código que o gera, com botão de copiar. */
export function Showcase({ children, code, center }: { children: ReactNode; code: string; center?: boolean }) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="flex items-center gap-1 border-b border-border px-2 py-1.5">
        <TabBtn active={tab === 'preview'} onClick={() => setTab('preview')}>Preview</TabBtn>
        <TabBtn active={tab === 'code'} onClick={() => setTab('code')}><Code2 className="size-3.5" /> Código</TabBtn>
      </div>
      {tab === 'preview' ? (
        <div className={cn('flex flex-wrap gap-3 bg-background p-6', center && 'items-center justify-center')}>{children}</div>
      ) : (
        <CodeBlock code={code} className="rounded-none border-0" />
      )}
    </div>
  );
}

function TabBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick}
      className={cn('inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors', active ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground')}>
      {children}
    </button>
  );
}

export function PropRow({ name, type, def, desc }: { name: string; type: string; def?: string; desc: string }) {
  return (
    <tr className="border-b border-border last:border-0">
      <td className="py-2 pr-4 font-mono text-xs font-medium text-primary">{name}</td>
      <td className="py-2 pr-4 font-mono text-xs text-muted-foreground">{type}</td>
      <td className="py-2 pr-4 font-mono text-xs text-muted-foreground">{def ?? '—'}</td>
      <td className="py-2 text-sm text-muted-foreground">{desc}</td>
    </tr>
  );
}

export function PropsTable({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-xl">
        <thead><tr className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
          <th className="px-4 py-2 font-medium">Prop</th><th className="px-4 py-2 font-medium">Tipo</th><th className="px-4 py-2 font-medium">Padrão</th><th className="px-4 py-2 font-medium">Descrição</th>
        </tr></thead>
        <tbody className="px-4">{children}</tbody>
      </table>
    </div>
  );
}
