import { notFound } from 'next/navigation';
import QuestDetailClient from '@/components/quests/QuestDetailClient';
import { getQuestEngagementAction } from '@/modules/progress/server-actions';
import { getQuest } from '@/modules/quests/server';

interface Props {
  params: Promise<{ id: string }>;
}

export const dynamic = 'force-dynamic';

export default async function QuestDetailPage({ params }: Props) {
  const { id } = await params;
  const quest = await getQuest.execute(id);

  if (!quest) notFound();

  return <QuestDetailClient initialEngagement={await getQuestEngagementAction(id)} quest={quest} />;
}
