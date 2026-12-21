import { Inbox, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import { toast } from 'sonner';
import { PageIntro, Section, Showcase } from '@/components/docs';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { Card } from '@/components/ui/card';

export default function Feedback() {
  return (
    <div>
      <PageIntro title="Feedback" description="Comunique estados de carregamento, vazio e resultado: Skeleton, EmptyState e Toasts (sonner)." />

      <Section title="Skeleton" description="Placeholder animado enquanto o conteúdo carrega.">
        <Showcase code={`<Skeleton className="h-10 w-10 rounded-full" />
<Skeleton className="h-4 w-48" />`}>
          <div className="flex w-full max-w-sm items-center gap-3">
            <Skeleton className="size-12 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        </Showcase>
      </Section>

      <Section title="EmptyState" description="Convite à ação quando não há conteúdo.">
        <Showcase code={`<EmptyState icon={<Inbox />} title="Caixa vazia"
  description="Nenhuma mensagem por aqui ainda."
  action={<Button>Nova mensagem</Button>} />`}>
          <div className="w-full">
            <EmptyState icon={<Inbox />} title="Caixa vazia" description="Nenhuma mensagem por aqui ainda." action={<Button size="sm">Nova mensagem</Button>} />
          </div>
        </Showcase>
      </Section>

      <Section title="Toast" description="Notificações não bloqueantes via sonner. Clique para disparar.">
        <Showcase code={`import { toast } from 'sonner';

toast.success('Salvo com sucesso');
toast.error('Algo deu errado');
toast.warning('Atenção');
toast('Informação');`}>
          <Button variant="outline" onClick={() => toast.success('Salvo com sucesso')}><CheckCircle2 className="size-4" /> Sucesso</Button>
          <Button variant="outline" onClick={() => toast.error('Algo deu errado')}><AlertTriangle className="size-4" /> Erro</Button>
          <Button variant="outline" onClick={() => toast.warning('Atenção')}><AlertTriangle className="size-4" /> Aviso</Button>
          <Button variant="outline" onClick={() => toast('Nova atualização disponível')}><Info className="size-4" /> Info</Button>
        </Showcase>
      </Section>

      <Section title="Inline (card de estado)">
        <Showcase code={`<Card className="border-destructive/40 bg-destructive/5 p-4">…</Card>`}>
          <Card className="w-full max-w-md border-destructive/40 bg-destructive/5 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="size-5 shrink-0 text-destructive" />
              <div><p className="text-sm font-medium">Falha ao carregar os dados</p><p className="text-sm text-muted-foreground">Verifique sua conexão e tente novamente.</p></div>
            </div>
          </Card>
        </Showcase>
      </Section>
    </div>
  );
}
