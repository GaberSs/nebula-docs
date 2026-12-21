import { Link } from 'react-router-dom';
import { Sparkles, Palette, Moon, Accessibility, Boxes, Zap, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const FEATURES = [
  { icon: Boxes, title: '20+ componentes', desc: 'Botões, formulários, tabelas, diálogos, feedback e mais — acessíveis por padrão (Radix UI).' },
  { icon: Palette, title: '6 acentos', desc: 'Navy, Emerald, Violet, Rose, Amber e Sky. Troque a paleta inteira com um atributo no <html>.' },
  { icon: Moon, title: 'Claro & escuro', desc: 'Todos os tokens têm variante para os dois temas. Nada de cores fixas.' },
  { icon: Accessibility, title: 'Acessível', desc: 'Foco visível, navegação por teclado e contraste adequado herdados do Radix.' },
  { icon: Zap, title: 'Tailwind v4', desc: 'Tokens via CSS variables e @theme inline. Sem runtime, sem CSS-in-JS.' },
  { icon: Sparkles, title: 'Uma só fonte', desc: 'O mesmo sistema por trás de 8 aplicações de portfólio, cada uma com sua identidade.' },
];

export default function Overview() {
  return (
    <div>
      <div className="mb-10">
        <Badge variant="secondary" className="mb-4"><Sparkles className="size-3" /> Design System</Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Nebula UI</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Uma biblioteca de componentes React + TypeScript construída sobre Radix UI e Tailwind CSS v4.
          Temas claro/escuro, paletas de acento intercambiáveis e acessibilidade de origem — a base
          que dá a cada produto do portfólio uma identidade própria sem reescrever componentes.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild><Link to="/instalacao">Começar <ArrowRight className="size-4" /></Link></Button>
          <Button asChild variant="outline"><Link to="/componentes/buttons">Ver componentes</Link></Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {FEATURES.map((f) => (
          <Card key={f.title} className="p-5">
            <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"><f.icon className="size-5" /></span>
            <h3 className="mt-3 font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6 flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <h3 className="font-semibold">Dica</h3>
          <p className="text-sm text-muted-foreground">Use o seletor de <strong>acento</strong> e o botão de <strong>tema</strong> no topo — toda esta documentação reage em tempo real.</p>
        </div>
        <Button asChild variant="secondary"><Link to="/acentos">Explorar acentos</Link></Button>
      </Card>
    </div>
  );
}
