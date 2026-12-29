import { CalendarClock, PiggyBank, Target, Wallet } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { StatCard } from '@/components/shared/stat-card';
import { useMyCouple } from '@/features/couples/hooks/use-my-couple';
import { useGoals } from '@/features/goals/hooks/use-goals';
import { summarizeGoals } from '@/features/goals/lib/summarize-goals';
import { formatCurrency } from '@/lib/format';

// Soma de todas as metas do casal: total, já pago, quanto falta e o valor
// mensal necessário (geral e por pessoa) para cumprir os prazos.
export function GoalsSummaryCard() {
  const { data: goals } = useGoals();
  const { data: couple } = useMyCouple();

  // Loading, erro e lista vazia já são comunicados pela GoalList na mesma tela.
  if (!goals || goals.length === 0) {
    return null;
  }

  const summary = summarizeGoals(goals);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Soma das metas</CardTitle>
        <CardDescription>
          {summary.goalsCount} {summary.goalsCount === 1 ? 'meta' : 'metas'}, sem contar as canceladas.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard label="Total das metas" value={formatCurrency(summary.totalTarget)} icon={Target} variant="primary" />
          <StatCard label="Falta pagar" value={formatCurrency(summary.totalRemaining)} icon={PiggyBank} variant="goal" />
          <StatCard label="Já pago" value={formatCurrency(summary.totalPaid)} icon={Wallet} variant="income" />
          <StatCard label="Necessário por mês" value={formatCurrency(summary.monthlyTotal)} icon={CalendarClock} />
        </div>

        <div className="flex flex-col gap-2">
          <Progress value={summary.progressPercentage} />
          <p className="text-xs text-muted-foreground">{Math.floor(summary.progressPercentage)}% concluído</p>
        </div>

        {summary.monthlyTotal > 0 && couple && (
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {couple.members.map((member) => (
              <span key={member.userId}>
                {member.name}:{' '}
                <strong className="font-semibold text-foreground">
                  {formatCurrency(summary.monthlyByUser[member.userId] ?? 0)}
                </strong>
                /mês
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
