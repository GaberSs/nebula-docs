export { Badge } from './badge';
export { Skeleton } from './skeleton';
export { EmptyState } from './empty-state';
import { Button } from './button';

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-destructive/40 px-6 py-10 text-center">
      <p className="font-medium text-destructive">Algo deu errado</p>
      <p className="text-sm text-muted-foreground">Não foi possível carregar os dados.</p>
      {onRetry && <Button variant="outline" size="sm" className="mt-2" onClick={onRetry}>Tentar novamente</Button>}
    </div>
  );
}
