import type { Goal } from '@/types/goals';

export interface GoalsSummary {
  goalsCount: number;
  totalTarget: number;
  totalPaid: number;
  totalRemaining: number;
  progressPercentage: number;
  monthlyTotal: number;
  monthlyByUser: Record<string, number>;
}

// Consolida todas as metas do casal. Canceladas ficam de fora; metas concluídas
// entram no total, mas não geram valor pendente nem parcela mensal, mesmo que
// tenham sido marcadas como concluídas manualmente antes de atingir o alvo.
export function summarizeGoals(goals: Goal[]): GoalsSummary {
  const validGoals = goals.filter((goal) => goal.status !== 'CANCELLED');
  const activeGoals = validGoals.filter((goal) => goal.status === 'IN_PROGRESS');

  const totalTarget = validGoals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const totalPaid = validGoals.reduce((sum, goal) => sum + goal.totalContributed, 0);
  const totalRemaining = activeGoals.reduce((sum, goal) => sum + goal.remainingAmount, 0);

  const monthlyByUser: Record<string, number> = {};
  for (const { userId, amount } of activeGoals.flatMap((goal) => goal.monthlyContributionTargets)) {
    monthlyByUser[userId] = (monthlyByUser[userId] ?? 0) + amount;
  }

  return {
    goalsCount: validGoals.length,
    totalTarget,
    totalPaid,
    totalRemaining,
    // Baseado no que falta, para que o excedente de uma meta não mascare outra pendente.
    progressPercentage: totalTarget > 0 ? ((totalTarget - totalRemaining) / totalTarget) * 100 : 0,
    monthlyTotal: Object.values(monthlyByUser).reduce((sum, amount) => sum + amount, 0),
    monthlyByUser,
  };
}
