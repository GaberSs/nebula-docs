import { PageIntro, Section, CodeBlock } from '@/components/docs';

const SEMANTIC = [
  ['--background', 'Fundo da página'],
  ['--foreground', 'Texto principal'],
  ['--card', 'Fundo de cartões'],
  ['--muted', 'Fundos sutis'],
  ['--muted-foreground', 'Texto secundário'],
  ['--primary', 'Cor de marca (acento)'],
  ['--primary-foreground', 'Texto sobre primary'],
  ['--secondary', 'Ações secundárias'],
  ['--accent', 'Realce suave'],
  ['--border', 'Bordas e divisórias'],
  ['--popover', 'Fundo de overlays'],
  ['--ring', 'Anel de foco'],
];
const SIGNAL = [
  ['--destructive', 'Erros e ações destrutivas'],
  ['--success', 'Sucesso'],
  ['--warning', 'Atenção'],
];

function Swatch({ token, desc }: { token: string; desc: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border p-3">
      <span className="size-10 shrink-0 rounded-md border border-border" style={{ background: `var(${token})` }} />
      <div className="min-w-0">
        <p className="font-mono text-xs font-medium">{token}</p>
        <p className="truncate text-xs text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

export default function Colors() {
  return (
    <div>
      <PageIntro title="Cores & tokens" description="Todas as cores são CSS variables semânticas — nunca valores fixos. Elas mudam com o tema e com o acento." />

      <Section title="Tokens semânticos" description="A base da interface. Referencie sempre o token, nunca o hex.">
        <div className="grid gap-3 sm:grid-cols-2">{SEMANTIC.map(([t, d]) => <Swatch key={t} token={t} desc={d} />)}</div>
      </Section>

      <Section title="Cores de sinalização" description="Estados de feedback, com variante para claro e escuro.">
        <div className="grid gap-3 sm:grid-cols-3">{SIGNAL.map(([t, d]) => <Swatch key={t} token={t} desc={d} />)}</div>
      </Section>

      <Section title="Uso" description="Via classes utilitárias do Tailwind mapeadas para os tokens.">
        <CodeBlock code={`<div className="bg-card text-foreground border-border">
  <p className="text-muted-foreground">Texto secundário</p>
  <button className="bg-primary text-primary-foreground">Ação</button>
  <span className="text-destructive">Erro</span>
</div>`} />
      </Section>
    </div>
  );
}
