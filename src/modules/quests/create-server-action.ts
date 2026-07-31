'use server';

import { and, eq, inArray } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { z } from 'zod';
import { getDatabase } from '@/infrastructure/db/client';
import { missions, questSpots, quests, spots } from '@/infrastructure/db/schema';
import { getAuth } from '@/modules/identity/infrastructure/auth';

const schema = z.object({
  title: z.string().trim().min(1).max(120),
  shortDescription: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(5000),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  category: z.enum(['nature', 'food', 'history', 'art', 'nightscape', 'seasonal', 'urban']),
  estimatedTime: z.string().trim().min(1).max(80),
  distance: z.string().trim().min(1).max(80),
  tags: z.string().max(500),
  spotIds: z.array(z.string().min(1)).min(1).max(20),
  missions: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(120),
        description: z.string().trim().min(1).max(1000),
        imageRequired: z.boolean(),
      })
    )
    .min(1)
    .max(20),
});
export type CreateQuestInput = z.input<typeof schema>;
export type CreateQuestResult =
  | { ok: true; id: string }
  | {
      ok: false;
      code: 'AUTHENTICATION_REQUIRED' | 'VALIDATION_ERROR' | 'SPOT_NOT_FOUND' | 'UNKNOWN_ERROR';
    };

export async function createQuestAction(input: CreateQuestInput): Promise<CreateQuestResult> {
  const session = await getAuth().api.getSession({ headers: await headers() });
  if (!session?.user) return { ok: false, code: 'AUTHENTICATION_REQUIRED' };
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { ok: false, code: 'VALIDATION_ERROR' };
  const value = parsed.data;
  const selectedSpotIds = Array.from(new Set(value.spotIds));
  try {
    const selectedSpots = await getDatabase()
      .select({ id: spots.id, imageUrl: spots.imageUrl })
      .from(spots)
      .where(and(inArray(spots.id, selectedSpotIds), eq(spots.status, 'published')));
    if (selectedSpots.length !== selectedSpotIds.length)
      return { ok: false, code: 'SPOT_NOT_FOUND' };
    const id = crypto.randomUUID();
    const now = new Date();
    const thumbnailUrl = selectedSpots[0].imageUrl;
    await getDatabase().transaction(async (tx) => {
      await tx.insert(quests).values({
        id,
        title: value.title,
        shortDescription: value.shortDescription,
        description: value.description,
        difficulty: value.difficulty,
        category: value.category,
        estimatedTime: value.estimatedTime,
        distance: value.distance,
        thumbnailUrl,
        coverImageUrl: thumbnailUrl,
        createdBy: session.user.name,
        creatorUserId: session.user.id,
        tags: value.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean)
          .slice(0, 10),
        status: 'published',
        publishedAt: now,
      });
      await tx
        .insert(questSpots)
        .values(
          selectedSpotIds.map((spotId, index) => ({ questId: id, spotId, order: index + 1 }))
        );
      await tx.insert(missions).values(
        value.missions.map((mission, index) => ({
          id: crypto.randomUUID(),
          questId: id,
          order: index + 1,
          title: mission.title,
          description: mission.description,
          imageRequired: mission.imageRequired,
        }))
      );
    });
    revalidatePath('/');
    revalidatePath('/quests');
    revalidatePath('/spots');
    return { ok: true, id };
  } catch {
    return { ok: false, code: 'UNKNOWN_ERROR' };
  }
}
