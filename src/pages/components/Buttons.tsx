import { ArrowRight, Plus, Trash2, Loader2 } from 'lucide-react';
import { PageIntro, Section, Showcase, PropsTable, PropRow } from '@/components/docs';
import { Button } from '@/components/ui/button';

export default function Buttons() {
  return (
    <div>
      <PageIntro title="Button" description="Ação principal da interface. Seis variantes e quatro tamanhos, com suporte a ícones e estado de carregamento." />

      <Section title="Variantes">
        <Showcase code={`<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="link">Link</Button>`}>
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </Showcase>
      </Section>

      <Section title="Tamanhos">
        <Showcase code={`<Button size="sm">Pequeno</Button>
<Button>Padrão</Button>
<Button size="lg">Grande</Button>
<Button size="icon"><Plus /></Button>`}>
          <Button size="sm">Pequeno</Button>
          <Button>Padrão</Button>
          <Button size="lg">Grande</Button>
          <Button size="icon"><Plus className="size-4" /></Button>
        </Showcase>
      </Section>

      <Section title="Com ícones e estados">
        <Showcase code={`<Button><Plus /> Novo</Button>
<Button variant="outline">Avançar <ArrowRight /></Button>
<Button variant="destructive"><Trash2 /> Excluir</Button>
<Button disabled><Loader2 className="animate-spin" /> Carregando</Button>`}>
          <Button><Plus className="size-4" /> Novo</Button>
          <Button variant="outline">Avançar <ArrowRight className="size-4" /></Button>
          <Button variant="destructive"><Trash2 className="size-4" /> Excluir</Button>
          <Button disabled><Loader2 className="size-4 animate-spin" /> Carregando</Button>
        </Showcase>
      </Section>

      <Section title="Props">
        <PropsTable>
          <PropRow name="variant" type="'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'" def="'default'" desc="Estilo visual do botão." />
          <PropRow name="size" type="'default' | 'sm' | 'lg' | 'icon'" def="'default'" desc="Tamanho e padding." />
          <PropRow name="asChild" type="boolean" def="false" desc="Renderiza o filho (ex.: um <Link>) no lugar do <button>." />
        </PropsTable>
      </Section>
    </div>
  );
}
