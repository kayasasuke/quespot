import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { MOCK_QUESTS } from '../src/lib/mock-data';
import * as schema from '../src/infrastructure/db/schema';

const databaseUrl = process.env.DATABASE_URL_DIRECT ?? process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL or DATABASE_URL_DIRECT is required to seed the database');
}

const sql = postgres(databaseUrl, { max: 1, prepare: false });
const db = drizzle(sql, { schema });

async function seed() {
  await db.transaction(async (tx) => {
    for (const quest of MOCK_QUESTS) {
      const createdAt = new Date(quest.createdAt);

      await tx
        .insert(schema.quests)
        .values({
          id: quest.id,
          title: quest.title,
          shortDescription: quest.shortDescription,
          description: quest.description,
          difficulty: quest.difficulty,
          category: quest.category,
          estimatedTime: quest.estimatedTime,
          distance: quest.distance,
          points: quest.points,
          thumbnailUrl: quest.thumbnailUrl,
          coverImageUrl: quest.coverImageUrl,
          completions: quest.completions,
          rating: quest.rating,
          reviewCount: quest.reviewCount,
          createdBy: quest.createdBy,
          tags: quest.tags,
          isNew: quest.isNew ?? false,
          isFeatured: quest.isFeatured ?? false,
          aiInsight: quest.aiInsight,
          status: 'published',
          publishedAt: createdAt,
          createdAt,
          updatedAt: createdAt,
        })
        .onConflictDoUpdate({
          target: schema.quests.id,
          set: {
            title: quest.title,
            shortDescription: quest.shortDescription,
            description: quest.description,
            difficulty: quest.difficulty,
            category: quest.category,
            estimatedTime: quest.estimatedTime,
            distance: quest.distance,
            points: quest.points,
            thumbnailUrl: quest.thumbnailUrl,
            coverImageUrl: quest.coverImageUrl,
            completions: quest.completions,
            rating: quest.rating,
            reviewCount: quest.reviewCount,
            createdBy: quest.createdBy,
            tags: quest.tags,
            isNew: quest.isNew ?? false,
            isFeatured: quest.isFeatured ?? false,
            aiInsight: quest.aiInsight,
            publishedAt: createdAt,
            updatedAt: new Date(),
          },
        });

      for (const spot of quest.spots) {
        await tx
          .insert(schema.spots)
          .values({
            id: spot.id,
            title: spot.title,
            description: spot.description,
            category: spot.category,
            latitude: spot.location.lat,
            longitude: spot.location.lng,
            address: spot.location.address,
            area: spot.location.area,
            imageUrl: spot.imageUrl,
            registeredBy: spot.registeredBy,
            tags: spot.tags,
            bestTime: spot.bestTime,
            seasonalNote: spot.seasonalNote,
            status: 'published',
            publishedAt: new Date(spot.registeredAt),
            createdAt: new Date(spot.registeredAt),
            updatedAt: new Date(spot.registeredAt),
          })
          .onConflictDoUpdate({
            target: schema.spots.id,
            set: {
              title: spot.title,
              description: spot.description,
              category: spot.category,
              latitude: spot.location.lat,
              longitude: spot.location.lng,
              address: spot.location.address,
              area: spot.location.area,
              imageUrl: spot.imageUrl,
              registeredBy: spot.registeredBy,
              tags: spot.tags,
              bestTime: spot.bestTime,
              seasonalNote: spot.seasonalNote,
              updatedAt: new Date(),
            },
          });

        await tx
          .insert(schema.questSpots)
          .values({ questId: quest.id, spotId: spot.id, order: quest.spots.indexOf(spot) + 1 })
          .onConflictDoUpdate({
            target: [schema.questSpots.questId, schema.questSpots.spotId],
            set: { order: quest.spots.indexOf(spot) + 1 },
          });
      }

      for (const mission of quest.missions) {
        await tx
          .insert(schema.missions)
          .values({ ...mission, questId: quest.id })
          .onConflictDoUpdate({
            target: schema.missions.id,
            set: {
              order: mission.order,
              title: mission.title,
              description: mission.description,
              hint: mission.hint,
              imageRequired: mission.imageRequired,
            },
          });
      }
    }
  });

  console.log(`Seeded ${MOCK_QUESTS.length} quests.`);
}

seed()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sql.end();
  });
