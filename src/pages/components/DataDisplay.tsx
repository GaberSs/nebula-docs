import { Users } from 'lucide-react';
import { PageIntro, Section, Showcase } from '@/components/docs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { StatCard } from '@/components/ui/stat-card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function DataDisplay() {
  return (
    <div>
      <PageIntro title="Exibição de dados" description="Componentes para apresentar informação: StatCard, Badge, Avatar, Progress e Table." />

      <Section title="StatCard" description="Métrica com delta e mini-sparkline opcionais.">
        <Showcase code={`<StatCard label="Receita" value="R$ 48,2k" delta={12.5} trend={[4,6,5,8,7,11]} icon={<Users />} />`}>
          <div className="grid w-full gap-4 sm:grid-cols-2">
            <StatCard label="Receita" value="R$ 48,2k" delta={12.5} trend={[4, 6, 5, 8, 7, 11]} icon={<Users />} />
            <StatCard label="Usuários ativos" value="1.284" delta={-3.1} hint="últimos 30 dias" />
          </div>
        </Showcase>
      </Section>

      <Section title="Badge" description="Rótulos de estado com variantes semânticas.">
        <Showcase code={`<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="destructive">Destructive</Badge>`}>
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </Showcase>
      </Section>

      <Section title="Avatar">
        <Showcase center code={`<Avatar><AvatarFallback>AS</AvatarFallback></Avatar>`}>
          {['AS', 'BC', 'RN', 'LD'].map((i) => (
            <Avatar key={i} className="size-10"><AvatarFallback>{i}</AvatarFallback></Avatar>
          ))}
        </Showcase>
      </Section>

      <Section title="Progress" description="Com tons semânticos.">
        <Showcase code={`<Progress value={40} />
<Progress value={70} tone="success" />
<Progress value={90} tone="warning" />`}>
          <div className="w-full max-w-sm space-y-3">
            <Progress value={40} />
            <Progress value={70} tone="success" />
            <Progress value={90} tone="warning" />
          </div>
        </Showcase>
      </Section>

      <Section title="Table">
        <Showcase code={`<Table>
  <TableHeader>…</TableHeader>
  <TableBody>…</TableBody>
</Table>`}>
          <div className="w-full">
            <Table>
              <TableHeader>
                <TableRow><TableHead>Nome</TableHead><TableHead>Função</TableHead><TableHead className="text-right">Status</TableHead></TableRow>
              </TableHeader>
              <TableBody>
                <TableRow><TableCell className="font-medium">Sofia Alves</TableCell><TableCell>Admin</TableCell><TableCell className="text-right"><Badge variant="success">Ativo</Badge></TableCell></TableRow>
                <TableRow><TableCell className="font-medium">Rafael Nunes</TableCell><TableCell>Agente</TableCell><TableCell className="text-right"><Badge variant="secondary">Ausente</Badge></TableCell></TableRow>
              </TableBody>
            </Table>
          </div>
        </Showcase>
      </Section>
    </div>
  );
}
