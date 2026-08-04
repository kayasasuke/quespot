'use server';

import { and, eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { getDatabase } from '@/infrastructure/db/client';
import { missions, questReports } from '@/infrastructure/db/schema';
import { getAuth } from '@/modules/identity/infrastructure/auth';
import { CompleteMission } from './application/complete-mission';
import { GetQuestProgress } from './application/get-quest-progress';
import { StartQuest } from './application/start-quest';
import { ToggleSavedQuest } from './application/toggle-saved-quest';
import { DrizzleProgressRepository } from './infrastructure/drizzle-progress-repository';

async function requireUserId() {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) throw new Error('AUTHENTICATION_REQUIRED');
  return session.user.id;
}

export async function toggleSavedQuestAction(questId: string) {
  const userId = await requireUserId();
  const savedQuest = await new ToggleSavedQuest(new DrizzleProgressRepository(userId)).execute(
    questId
  );
  revalidatePath(`/quests/${questId}`);
  revalidatePath('/mypage');
  return { saved: savedQuest !== null };
}

export async function getQuestEngagementAction(questId: string) {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) return { saved: false, progress: null };

  const repository = new DrizzleProgressRepository(session.user.id);
  const [savedQuest, progress] = await Promise.all([
    repository.findSavedQuest(questId),
    new GetQuestProgress(repository).execute(questId),
  ]);
  return { saved: savedQuest !== null, progress };
}

export async function startQuestAction(questId: string) {
  const userId = await requireUserId();
  const missionRows = await getDatabase()
    .select({ id: missions.id })
    .from(missions)
    .where(eq(missions.questId, questId));
  const progress = await new StartQuest(new DrizzleProgressRepository(userId)).execute(
    questId,
    missionRows.length
  );
  revalidatePath(`/quests/${questId}`);
  revalidatePath('/mypage');
  return progress;
}

export async function completeMissionAction(questId: string, missionId: string) {
  const userId = await requireUserId();
  const missionRows = await getDatabase()
    .select({ id: missions.id })
    .from(missions)
    .where(and(eq(missions.id, missionId), eq(missions.questId, questId)));
  if (missionRows.length !== 1) throw new Error('MISSION_NOT_FOUND');

  const totalMissions = await getDatabase()
    .select({ id: missions.id })
    .from(missions)
    .where(eq(missions.questId, questId));
  const progress = await new CompleteMission(new DrizzleProgressRepository(userId)).execute({
    questId,
    missionId,
    totalMissions: totalMissions.length,
  });
  revalidatePath(`/quests/${questId}`);
  revalidatePath('/mypage');
  return progress;
}

const reportReasons = [
  'incorrect_information',
  'inappropriate_content',
  'closed_or_unavailable',
  'other',
] as const;

export async function reportQuestAction({
  questId,
  reason,
  details,
}: {
  questId: string;
  reason: (typeof reportReasons)[number];
  details: string;
}) {
  const userId = await requireUserId();
  if (!reportReasons.includes(reason)) throw new Error('INVALID_REPORT_REASON');

  const trimmedDetails = details.trim();
  if (trimmedDetails.length > 1_000) throw new Error('REPORT_DETAILS_TOO_LONG');

  await getDatabase()
    .insert(questReports)
    .values({
      id: crypto.randomUUID(),
      questId,
      userId,
      reason,
      details: trimmedDetails || null,
    });
}
