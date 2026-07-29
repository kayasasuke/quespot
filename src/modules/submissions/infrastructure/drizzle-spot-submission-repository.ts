import { eq } from 'drizzle-orm';
import { getDatabase } from '@/infrastructure/db/client';
import { spots } from '@/infrastructure/db/schema';
import type { SpotSubmission } from '../domain/spot-submission';
import type { SpotSubmissionRepository } from '../domain/spot-submission-repository';

function toSubmission(row: typeof spots.$inferSelect): SpotSubmission {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    area: row.area,
    location: {
      latitude: row.latitude,
      longitude: row.longitude,
      address: row.address,
    },
    media: [{ id: row.id, type: 'image', url: row.imageUrl }],
    tags: row.tags,
    bestTime: row.bestTime,
    seasonalNote: row.seasonalNote,
    registeredBy: row.registeredBy,
    ownerUserId: row.ownerUserId ?? '',
    status: row.status === 'draft' || row.status === 'hidden' ? 'pending_review' : row.status,
    submittedAt: row.createdAt,
    publishedAt: row.publishedAt,
  };
}

export class DrizzleSpotSubmissionRepository implements SpotSubmissionRepository {
  async save(submission: SpotSubmission): Promise<void> {
    const image = submission.media.find((media) => media.type === 'image');
    if (!image) throw new Error('SPOT_IMAGE_REQUIRED');

    await getDatabase()
      .insert(spots)
      .values({
        id: submission.id,
        title: submission.title,
        description: submission.description,
        category: submission.category,
        latitude: submission.location.latitude,
        longitude: submission.location.longitude,
        address: submission.location.address ?? '',
        area: submission.area,
        imageUrl: image.url,
        registeredBy: submission.registeredBy,
        ownerUserId: submission.ownerUserId,
        tags: submission.tags,
        bestTime: submission.bestTime,
        seasonalNote: submission.seasonalNote,
        status: submission.status,
        publishedAt: submission.publishedAt,
        createdAt: submission.submittedAt,
        updatedAt: submission.submittedAt,
      });
  }

  async findById(id: string): Promise<SpotSubmission | null> {
    const [row] = await getDatabase().select().from(spots).where(eq(spots.id, id)).limit(1);
    return row ? toSubmission(row) : null;
  }
}
