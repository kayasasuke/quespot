import { and, desc, eq } from 'drizzle-orm';
import { getDatabase } from '@/infrastructure/db/client';
import {
  questProgress,
  quests,
  savedQuests,
  spots,
  userProfiles,
} from '@/infrastructure/db/schema';

export class DrizzleMyPageRepository {
  constructor(private readonly userId: string) {}

  async getDashboard() {
    const db = getDatabase();
    const [profileRows, registeredSpots, saved, progress] = await Promise.all([
      db.select().from(userProfiles).where(eq(userProfiles.userId, this.userId)).limit(1),
      db
        .select({
          id: spots.id,
          title: spots.title,
          imageUrl: spots.imageUrl,
          createdAt: spots.createdAt,
        })
        .from(spots)
        .where(and(eq(spots.ownerUserId, this.userId), eq(spots.status, 'published')))
        .orderBy(desc(spots.createdAt))
        .limit(6),
      db
        .select({
          id: quests.id,
          title: quests.title,
          thumbnailUrl: quests.thumbnailUrl,
          category: quests.category,
          estimatedTime: quests.estimatedTime,
          createdAt: savedQuests.createdAt,
        })
        .from(savedQuests)
        .innerJoin(quests, eq(savedQuests.questId, quests.id))
        .where(eq(savedQuests.userId, this.userId))
        .orderBy(desc(savedQuests.createdAt))
        .limit(6),
      db
        .select({
          id: quests.id,
          title: quests.title,
          thumbnailUrl: quests.thumbnailUrl,
          category: quests.category,
          estimatedTime: quests.estimatedTime,
          isCompleted: questProgress.isCompleted,
          completedMissions: questProgress.completedMissions,
          updatedAt: questProgress.updatedAt,
        })
        .from(questProgress)
        .innerJoin(quests, eq(questProgress.questId, quests.id))
        .where(eq(questProgress.userId, this.userId))
        .orderBy(desc(questProgress.updatedAt))
        .limit(6),
    ]);
    return { profile: profileRows[0] ?? null, registeredSpots, saved, progress };
  }
}
