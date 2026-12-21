import { useState } from 'react';
import { Mail } from 'lucide-react';
import { PageIntro, Section, Showcase } from '@/components/docs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Forms() {
  const [fruit, setFruit] = useState('');
  return (
    <div>
      <PageIntro title="Formulários" description="Entradas acessíveis que herdam o anel de foco e os tokens do tema: Input, Textarea, Select, Switch e Checkbox." />

      <Section title="Input & Label">
        <Showcase code={`<Label htmlFor="email">E-mail</Label>
<Input id="email" type="email" placeholder="voce@exemplo.com" />`}>
          <div className="w-full max-w-sm space-y-1.5">
            <Label htmlFor="email">E-mail</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="email" type="email" placeholder="voce@exemplo.com" className="pl-9" />
            </div>
          </div>
        </Showcase>
      </Section>

      <Section title="Textarea">
        <Showcase code={`<Textarea placeholder="Escreva sua mensagem…" rows={4} />`}>
          <Textarea placeholder="Escreva sua mensagem…" rows={4} className="w-full max-w-sm" />
        </Showcase>
      </Section>

      <Section title="Select">
        <Showcase code={`<Select value={fruit} onValueChange={setFruit}>
  <SelectTrigger><SelectValue placeholder="Escolha…" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Maçã</SelectItem>
    <SelectItem value="grape">Uva</SelectItem>
  </SelectContent>
</Select>`}>
          <Select value={fruit} onValueChange={setFruit}>
            <SelectTrigger className="w-56"><SelectValue placeholder="Escolha uma fruta…" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Maçã</SelectItem>
              <SelectItem value="grape">Uva</SelectItem>
              <SelectItem value="orange">Laranja</SelectItem>
            </SelectContent>
          </Select>
        </Showcase>
      </Section>

      <Section title="Switch & Checkbox">
        <Showcase center code={`<Switch defaultChecked />
<Checkbox defaultChecked />`}>
          <label className="flex items-center gap-2 text-sm"><Switch defaultChecked /> Notificações</label>
          <label className="flex items-center gap-2 text-sm"><Checkbox defaultChecked /> Aceito os termos</label>
          <label className="flex items-center gap-2 text-sm"><Checkbox /> Receber novidades</label>
        </Showcase>
      </Section>
    </div>
  );
}
