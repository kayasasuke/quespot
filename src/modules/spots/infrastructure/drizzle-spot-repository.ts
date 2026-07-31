import { desc, eq } from 'drizzle-orm';
import { getDatabase } from '@/infrastructure/db/client';
import { spots } from '@/infrastructure/db/schema';
import type { Spot } from '@/lib/types';

function toSpot(row: typeof spots.$inferSelect): Spot {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    location: { lat: row.latitude, lng: row.longitude, address: row.address, area: row.area },
    imageUrl: row.imageUrl,
    registeredBy: row.registeredBy,
    registeredAt: row.createdAt.toISOString().slice(0, 10),
    tags: row.tags,
    bestTime: row.bestTime ?? undefined,
    seasonalNote: row.seasonalNote ?? undefined,
  };
}

export class DrizzleSpotRepository {
  async findMany(): Promise<Spot[]> {
    const rows = await getDatabase()
      .select()
      .from(spots)
      .where(eq(spots.status, 'published'))
      .orderBy(desc(spots.createdAt));
    return rows.map(toSpot);
  }

  async findById(id: string): Promise<Spot | null> {
    const [row] = await getDatabase().select().from(spots).where(eq(spots.id, id)).limit(1);
    return row?.status === 'published' ? toSpot(row) : null;
  }
}
