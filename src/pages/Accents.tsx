import { Check } from 'lucide-react';
import { useDocs, ACCENTS } from '@/store';
import { PageIntro, Section, CodeBlock } from '@/components/docs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

export default function Accents() {
  const { accent, setAccent } = useDocs();

  return (
    <div>
      <PageIntro title="Acentos" description="A mesma biblioteca, seis identidades. O acento troca a cor de marca (primary, ring, accent) sem mexer em nenhum componente." />

      <Section title="Escolha um acento" description="Clique para aplicar em toda a documentação — e veja o preview abaixo reagir.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {ACCENTS.map((a) => (
            <button key={a.id} onClick={() => setAccent(a.id)}
              className={cn('flex items-center gap-3 rounded-lg border p-3 text-left transition', accent === a.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50')}>
              <span className="grid size-9 shrink-0 place-items-center rounded-full text-white" style={{ background: a.swatch }}>
                {accent === a.id && <Check className="size-4" />}
              </span>
              <div>
                <p className="text-sm font-medium">{a.label}</p>
                <p className="font-mono text-[11px] text-muted-foreground">{a.id === 'navy' ? 'padrão' : `data-accent="${a.id}"`}</p>
              </div>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Preview ao vivo" description="Componentes reais usando o acento selecionado.">
        <Card className="space-y-5 p-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primário</Button>
            <Button variant="secondary">Secundário</Button>
            <Button variant="outline">Outline</Button>
            <Badge>Badge</Badge>
            <Switch defaultChecked />
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-muted-foreground"><span>Progresso</span><span>68%</span></div>
            <Progress value={68} />
          </div>
          <div className="rounded-lg bg-accent p-3 text-sm text-accent-foreground">Realce com a cor <code>--accent</code> do tema atual.</div>
        </Card>
      </Section>

      <Section title="Como aplicar">
        <CodeBlock code={`// Em qualquer lugar do app:
document.documentElement.setAttribute('data-accent', 'violet');
// 'navy' é o padrão — remova o atributo para voltar.`} />
      </Section>
    </div>
  );
}
