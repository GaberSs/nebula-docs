import { PageIntro, Section, CodeBlock } from '@/components/docs';
import { Card } from '@/components/ui/card';

const STACK = [
  ['React 19 + TypeScript', 'Base de componentes tipados.'],
  ['Tailwind CSS v4', 'Tokens via CSS variables e @theme inline.'],
  ['Radix UI', 'Primitivos acessíveis (dialog, select, dropdown, switch…).'],
  ['class-variance-authority', 'Variantes de componentes com segurança de tipos.'],
  ['lucide-react', 'Ícones.'],
  ['sonner', 'Toasts.'],
];

export default function Installation() {
  return (
    <div>
      <PageIntro title="Instalação" description="A Nebula é consumida por cópia: os tokens e os componentes vivem no seu projeto, sob o seu controle." />

      <Section title="1. Dependências" description="Instale a stack base no seu projeto Vite + React.">
        <CodeBlock code={`npm install @radix-ui/react-dialog @radix-ui/react-select \\
  @radix-ui/react-dropdown-menu @radix-ui/react-switch \\
  class-variance-authority clsx tailwind-merge lucide-react sonner
npm install -D tailwindcss @tailwindcss/vite tw-animate-css`} />
      </Section>

      <Section title="2. Tokens" description="Copie o index.css da Nebula — é onde moram as CSS variables de tema e os acentos.">
        <CodeBlock code={`/* src/index.css */
@import 'tailwindcss';
@import 'tw-animate-css';

:root {
  --background: #ffffff;
  --foreground: #0a0a0a;
  --primary: #1e40af;        /* navy (padrão) */
  --primary-foreground: #ffffff;
  /* …demais tokens… */
}
.dark { /* variantes escuras */ }

[data-accent='emerald'] { --primary: #047857; /* … */ }
[data-accent='sky']     { --primary: #0369a1; /* … */ }`} />
      </Section>

      <Section title="3. Componentes" description="Copie os componentes que usar de src/components/ui para o seu projeto. Cada um é autocontido.">
        <CodeBlock code={`import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function Example() {
  return (
    <Card className="p-6">
      <Button>Olá, Nebula</Button>
    </Card>
  );
}`} />
      </Section>

      <Section title="4. Tema & acento" description="Alterne o tema e a paleta inteira com atributos no <html>.">
        <CodeBlock code={`// tema escuro
document.documentElement.classList.add('dark');

// paleta de acento (emerald, violet, rose, amber, sky)
document.documentElement.setAttribute('data-accent', 'sky');
// navy é o padrão — basta remover o atributo`} />
      </Section>

      <Section title="Stack">
        <div className="grid gap-3 sm:grid-cols-2">
          {STACK.map(([name, desc]) => (
            <Card key={name} className="p-4">
              <p className="text-sm font-semibold">{name}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}
