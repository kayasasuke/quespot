import { and, asc, desc, eq, ilike, or } from 'drizzle-orm';
import { getDatabase } from '@/infrastructure/db/client';
import { missions, questSpots, quests, reviews, spots, users } from '@/infrastructure/db/schema';
import type { Quest } from '@/lib/types';
import type { QuestRepository, QuestSearchCriteria } from '../domain/quest-repository';

type QuestRow = typeof quests.$inferSelect;

function toQuestSummary(quest: QuestRow): Quest {
  return {
    id: quest.id,
    title: quest.title,
    description: quest.description,
    shortDescription: quest.shortDescription,
    difficulty: quest.difficulty,
    category: quest.category,
    estimatedTime: quest.estimatedTime,
    distance: quest.distance,
    points: quest.points,
    thumbnailUrl: quest.thumbnailUrl,
    coverImageUrl: quest.coverImageUrl,
    spots: [],
    missions: [],
    completions: quest.completions,
    rating: quest.rating,
    reviewCount: quest.reviewCount,
    reviews: [],
    createdBy: quest.createdBy,
    createdAt: quest.createdAt.toISOString().slice(0, 10),
    tags: quest.tags,
    isNew: quest.isNew,
    isFeatured: quest.isFeatured,
    aiInsight: quest.aiInsight ?? undefined,
  };
}

export class DrizzleQuestRepository implements QuestRepository {
  async findById(id: string): Promise<Quest | null> {
    const db = getDatabase();
    const [quest] = await db
      .select()
      .from(quests)
      .where(and(eq(quests.id, id), eq(quests.status, 'published')))
      .limit(1);

    if (!quest) return null;

    const [spotRows, missionRows, reviewRows] = await Promise.all([
      db
        .select({ spot: spots })
        .from(questSpots)
        .innerJoin(spots, eq(questSpots.spotId, spots.id))
        .where(and(eq(questSpots.questId, id), eq(spots.status, 'published')))
        .orderBy(asc(questSpots.order)),
      db.select().from(missions).where(eq(missions.questId, id)).orderBy(asc(missions.order)),
      db
        .select({ review: reviews, user: users })
        .from(reviews)
        .innerJoin(users, eq(reviews.userId, users.id))
        .where(eq(reviews.questId, id))
        .orderBy(desc(reviews.createdAt)),
    ]);

    return {
      ...toQuestSummary(quest),
      spots: spotRows.map(({ spot }) => ({
        id: spot.id,
        title: spot.title,
        description: spot.description,
        category: spot.category,
        location: {
          lat: spot.latitude,
          lng: spot.longitude,
          address: spot.address,
          area: spot.area,
        },
        imageUrl: spot.imageUrl,
        registeredBy: spot.registeredBy,
        registeredAt: spot.createdAt.toISOString().slice(0, 10),
        tags: spot.tags,
        bestTime: spot.bestTime ?? undefined,
        seasonalNote: spot.seasonalNote ?? undefined,
      })),
      missions: missionRows.map((mission) => ({
        id: mission.id,
        order: mission.order,
        title: mission.title,
        description: mission.description,
        hint: mission.hint ?? undefined,
        imageRequired: mission.imageRequired,
      })),
      reviews: reviewRows.map(({ review, user }) => ({
        id: review.id,
        userId: review.userId,
        userName: user.name,
        userAvatar: user.image ?? undefined,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.createdAt.toISOString().slice(0, 10),
        aiSummary: review.aiSummary ?? undefined,
      })),
    };
  }

  async findMany(criteria: QuestSearchCriteria = {}): Promise<Quest[]> {
    const db = getDatabase();
    const conditions = [eq(quests.status, 'published')];
    const search = criteria.search?.trim();

    if (criteria.category) conditions.push(eq(quests.category, criteria.category));
    if (criteria.difficulty) conditions.push(eq(quests.difficulty, criteria.difficulty));
    if (search) {
      const pattern = `%${search}%`;
      const searchCondition = or(
        ilike(quests.title, pattern),
        ilike(quests.shortDescription, pattern),
        ilike(quests.description, pattern)
      );
      if (searchCondition) conditions.push(searchCondition);
    }

    const orderBy =
      criteria.sort === 'new'
        ? [desc(quests.createdAt)]
        : criteria.sort === 'rating'
          ? [desc(quests.rating), desc(quests.reviewCount)]
          : criteria.sort === 'points'
            ? [desc(quests.points)]
            : [desc(quests.completions)];

    const result = await db
      .select()
      .from(quests)
      .where(and(...conditions))
      .orderBy(...orderBy)
      .limit(criteria.limit ?? 100);

    return result.map(toQuestSummary);
  }
}
