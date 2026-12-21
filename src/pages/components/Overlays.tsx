import { ChevronDown, Pencil, Trash2, Copy } from 'lucide-react';
import { PageIntro, Section, Showcase } from '@/components/docs';
import { Button } from '@/components/ui/button';
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Overlays() {
  return (
    <div>
      <PageIntro title="Overlays" description="Camadas acessíveis construídas sobre o Radix: Dialog, DropdownMenu e Tabs — foco preso, Esc para fechar e navegação por teclado." />

      <Section title="Dialog">
        <Showcase center code={`<Dialog>
  <DialogTrigger asChild><Button>Abrir</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Editar perfil</DialogTitle>
      <DialogDescription>Atualize suas informações.</DialogDescription>
    </DialogHeader>
    …
    <DialogFooter>…</DialogFooter>
  </DialogContent>
</Dialog>`}>
          <Dialog>
            <DialogTrigger asChild><Button>Abrir diálogo</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Editar perfil</DialogTitle>
                <DialogDescription>Atualize suas informações e salve.</DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                <div className="space-y-1.5"><Label htmlFor="n">Nome</Label><Input id="n" defaultValue="Gabriel" /></div>
                <div className="space-y-1.5"><Label htmlFor="e">E-mail</Label><Input id="e" type="email" defaultValue="gabriel@exemplo.com" /></div>
              </div>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancelar</Button></DialogClose>
                <DialogClose asChild><Button>Salvar</Button></DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Showcase>
      </Section>

      <Section title="DropdownMenu">
        <Showcase center code={`<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="outline">Ações <ChevronDown /></Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>Ações</DropdownMenuLabel>
    <DropdownMenuItem><Pencil /> Editar</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem className="text-destructive"><Trash2 /> Excluir</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild><Button variant="outline">Ações <ChevronDown className="size-4" /></Button></DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Ações</DropdownMenuLabel>
              <DropdownMenuItem><Pencil className="size-4" /> Editar</DropdownMenuItem>
              <DropdownMenuItem><Copy className="size-4" /> Duplicar</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive"><Trash2 className="size-4" /> Excluir</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Showcase>
      </Section>

      <Section title="Tabs">
        <Showcase code={`<Tabs defaultValue="conta">
  <TabsList>
    <TabsTrigger value="conta">Conta</TabsTrigger>
    <TabsTrigger value="senha">Senha</TabsTrigger>
  </TabsList>
  <TabsContent value="conta">…</TabsContent>
  <TabsContent value="senha">…</TabsContent>
</Tabs>`}>
          <Tabs defaultValue="conta" className="w-full max-w-md">
            <TabsList>
              <TabsTrigger value="conta">Conta</TabsTrigger>
              <TabsTrigger value="senha">Senha</TabsTrigger>
              <TabsTrigger value="notif">Notificações</TabsTrigger>
            </TabsList>
            <TabsContent value="conta" className="mt-4 text-sm text-muted-foreground">Gerencie os dados da sua conta e preferências de perfil.</TabsContent>
            <TabsContent value="senha" className="mt-4 text-sm text-muted-foreground">Altere sua senha e configure a verificação em duas etapas.</TabsContent>
            <TabsContent value="notif" className="mt-4 text-sm text-muted-foreground">Escolha o que deseja receber por e-mail e no app.</TabsContent>
          </Tabs>
        </Showcase>
      </Section>
    </div>
  );
}
