import { and, eq } from 'drizzle-orm';
import { getDatabase } from '@/infrastructure/db/client';
import {
  missionCompletions,
  missions,
  questProgress,
  savedQuests,
} from '@/infrastructure/db/schema';
import type { QuestProgress, SavedQuest } from '../domain/progress';
import type { ProgressRepository } from '../domain/progress-repository';

export class DrizzleProgressRepository implements ProgressRepository {
  constructor(private readonly userId: string) {}

  async findSavedQuest(questId: string): Promise<SavedQuest | null> {
    const [savedQuest] = await getDatabase()
      .select()
      .from(savedQuests)
      .where(and(eq(savedQuests.userId, this.userId), eq(savedQuests.questId, questId)))
      .limit(1);
    return savedQuest ? { questId: savedQuest.questId, savedAt: savedQuest.createdAt } : null;
  }

  async saveQuest(savedQuest: SavedQuest): Promise<void> {
    await getDatabase()
      .insert(savedQuests)
      .values({ userId: this.userId, questId: savedQuest.questId, createdAt: savedQuest.savedAt })
      .onConflictDoNothing();
  }

  async removeSavedQuest(questId: string): Promise<void> {
    await getDatabase()
      .delete(savedQuests)
      .where(and(eq(savedQuests.userId, this.userId), eq(savedQuests.questId, questId)));
  }

  async findQuestProgress(questId: string): Promise<QuestProgress | null> {
    const db = getDatabase();
    const [progressRows, completions, total] = await Promise.all([
      db
        .select()
        .from(questProgress)
        .where(and(eq(questProgress.userId, this.userId), eq(questProgress.questId, questId)))
        .limit(1),
      db
        .select({ missionId: missionCompletions.missionId })
        .from(missionCompletions)
        .innerJoin(missions, eq(missionCompletions.missionId, missions.id))
        .where(and(eq(missionCompletions.userId, this.userId), eq(missions.questId, questId))),
      db.select({ id: missions.id }).from(missions).where(eq(missions.questId, questId)),
    ]);

    const [progress] = progressRows;
    if (!progress) return null;
    return {
      questId,
      completedMissionIds: completions.map((completion) => completion.missionId),
      totalMissions: total.length,
      startedAt: progress.startedAt,
      updatedAt: progress.updatedAt,
      completedAt: progress.completedAt,
    };
  }

  async saveQuestProgress(progress: QuestProgress): Promise<void> {
    const db = getDatabase();
    await db.transaction(async (tx) => {
      await tx
        .insert(questProgress)
        .values({
          userId: this.userId,
          questId: progress.questId,
          completedMissions: progress.completedMissionIds.length,
          isCompleted: progress.completedAt !== null,
          startedAt: progress.startedAt,
          completedAt: progress.completedAt,
          updatedAt: progress.updatedAt,
        })
        .onConflictDoUpdate({
          target: [questProgress.userId, questProgress.questId],
          set: {
            completedMissions: progress.completedMissionIds.length,
            isCompleted: progress.completedAt !== null,
            completedAt: progress.completedAt,
            updatedAt: progress.updatedAt,
          },
        });

      for (const missionId of progress.completedMissionIds) {
        await tx
          .insert(missionCompletions)
          .values({ userId: this.userId, missionId, completedAt: progress.updatedAt })
          .onConflictDoNothing();
      }
    });
  }
}
