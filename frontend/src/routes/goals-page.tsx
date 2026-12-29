import { PageHeader } from '@/components/shared/page-header';
import { InvitePartnerCard } from '@/features/couples/components/invite-partner-card';
import { PendingInvitesCard } from '@/features/couples/components/pending-invites-card';
import { useMyCouple } from '@/features/couples/hooks/use-my-couple';
import { GoalList } from '@/features/goals/components/goal-list';
import { GoalsSummaryCard } from '@/features/goals/components/goals-summary-card';

// Tela inicial: sem casal formado mostra os convites; com casal, a soma e a lista de metas.
export function GoalsPage() {
  const { data: couple, isLoading } = useMyCouple();

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Carregando...</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Metas" description="Quanto somam as metas do casal e quanto ainda falta pagar." />
      {couple ? (
        <>
          <GoalsSummaryCard />
          <GoalList />
        </>
      ) : (
        <>
          <PendingInvitesCard />
          <InvitePartnerCard />
        </>
      )}
    </div>
  );
}
