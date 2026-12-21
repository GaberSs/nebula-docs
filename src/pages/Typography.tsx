import { PageIntro, Section, CodeBlock } from '@/components/docs';

const SCALE = [
  ['text-4xl', 'font-bold', 'Display'],
  ['text-3xl', 'font-bold', 'Título de página'],
  ['text-2xl', 'font-bold', 'Título de seção'],
  ['text-xl', 'font-semibold', 'Subtítulo'],
  ['text-lg', 'font-semibold', 'Destaque'],
  ['text-base', 'font-normal', 'Corpo'],
  ['text-sm', 'font-normal', 'Corpo secundário'],
  ['text-xs', 'font-medium', 'Rótulos e metadados'],
];

export default function Typography() {
  return (
    <div>
      <PageIntro title="Tipografia" description="Uma escala consistente baseada na fonte do sistema, com pesos intencionais e espaçamento legível." />

      <Section title="Escala">
        <div className="space-y-4 rounded-xl border border-border p-6">
          {SCALE.map(([size, weight, label]) => (
            <div key={size} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3 last:border-0 last:pb-0">
              <span className={`${size} ${weight} tracking-tight`}>Nebula UI</span>
              <span className="font-mono text-xs text-muted-foreground">{size} · {weight} · {label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Corpo de texto" description="Largura de linha confortável e cor suave para leitura longa.">
        <div className="rounded-xl border border-border p-6">
          <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
            Um bom design system trata a tipografia como parte da hierarquia de informação, não como
            decoração. Tamanhos, pesos e espaçamento trabalham juntos para guiar o olhar e deixar claro
            o que é título, o que é corpo e o que é um detalhe de apoio.
          </p>
        </div>
      </Section>

      <Section title="Números tabulares" description="Para tabelas e métricas, a classe .tabular alinha os dígitos.">
        <div className="rounded-xl border border-border p-6">
          <div className="flex gap-8">
            <div><p className="text-xs text-muted-foreground">Padrão</p><p className="text-2xl font-bold">1.482,30</p></div>
            <div><p className="text-xs text-muted-foreground">.tabular</p><p className="tabular text-2xl font-bold">1.482,30</p></div>
          </div>
        </div>
      </Section>

      <Section title="Uso">
        <CodeBlock code={`<h1 className="text-3xl font-bold tracking-tight">Título</h1>
<p className="text-sm text-muted-foreground">Texto de apoio</p>
<span className="tabular">1.482,30</span>`} />
      </Section>
    </div>
  );
}
