'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { z } from 'zod';
import {
  getSupabaseStorageBucket,
  getSupabaseStorageClient,
} from '@/infrastructure/supabase/storage';
import { getAuth } from '@/modules/identity/infrastructure/auth';
import { CreateSpotSubmission } from './application/create-spot-submission';
import { spotCategories } from './domain/spot-submission';
import { DrizzleSpotSubmissionRepository } from './infrastructure/drizzle-spot-submission-repository';

const createSpotSubmissionSchema = z.object({
  title: z.string().trim().min(1).max(120),
  shortDescription: z.string().trim().min(1).max(200),
  description: z.string().trim().max(5_000),
  category: z.enum(spotCategories),
  area: z.string().trim().min(1).max(120),
  address: z.string().trim().min(1).max(300),
  latitude: z.number().finite().min(-90).max(90),
  longitude: z.number().finite().min(-180).max(180),
  bestTime: z.string().trim().max(200),
  seasonalNote: z.string().trim().max(500),
  tags: z.string().max(500),
  imageUrl: z.string().url(),
});

export type CreateSpotSubmissionActionInput = z.input<typeof createSpotSubmissionSchema>;
export type CreateSpotSubmissionActionResult =
  | { ok: true; id: string }
  | { ok: false; code: 'AUTHENTICATION_REQUIRED' | 'VALIDATION_ERROR' | 'UNKNOWN_ERROR' };
export type UploadSpotImageActionResult =
  | { ok: true; url: string }
  | { ok: false; code: 'AUTHENTICATION_REQUIRED' | 'INVALID_FILE' | 'UPLOAD_FAILED' };

const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

async function getSessionUser() {
  return getAuth().api.getSession({ headers: await headers() });
}

export async function uploadSpotImageAction(
  formData: FormData
): Promise<UploadSpotImageActionResult> {
  const session = await getSessionUser();
  if (!session?.user) return { ok: false, code: 'AUTHENTICATION_REQUIRED' };
  const file = formData.get('file');
  if (
    !(file instanceof File) ||
    file.size === 0 ||
    file.size > MAX_IMAGE_SIZE_BYTES ||
    !ACCEPTED_IMAGE_TYPES.has(file.type)
  )
    return { ok: false, code: 'INVALID_FILE' };

  const extension = file.type === 'image/jpeg' ? 'jpg' : file.type.split('/')[1];
  const path = `spots/${session.user.id}/${crypto.randomUUID()}.${extension}`;
  const storage = getSupabaseStorageClient();
  const { error } = await storage.storage
    .from(getSupabaseStorageBucket())
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) return { ok: false, code: 'UPLOAD_FAILED' };
  return {
    ok: true,
    url: storage.storage.from(getSupabaseStorageBucket()).getPublicUrl(path).data.publicUrl,
  };
}

export async function createSpotSubmissionAction(
  input: CreateSpotSubmissionActionInput
): Promise<CreateSpotSubmissionActionResult> {
  const session = await getSessionUser();
  if (!session?.user) return { ok: false, code: 'AUTHENTICATION_REQUIRED' };

  const parsed = createSpotSubmissionSchema.safeParse(input);
  if (!parsed.success) return { ok: false, code: 'VALIDATION_ERROR' };

  try {
    const value = parsed.data;
    const submission = await new CreateSpotSubmission(
      new DrizzleSpotSubmissionRepository()
    ).execute({
      title: value.title,
      description: [value.shortDescription, value.description].filter(Boolean).join('\n\n'),
      category: value.category,
      area: value.area,
      location: {
        latitude: value.latitude,
        longitude: value.longitude,
        address: value.address,
      },
      media: [{ id: 'image', type: 'image', url: value.imageUrl }],
      tags: value.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean)
        .slice(0, 10),
      bestTime: value.bestTime || null,
      seasonalNote: value.seasonalNote || null,
      registeredBy: session.user.name,
      ownerUserId: session.user.id,
    });

    revalidatePath('/');
    revalidatePath('/quests');
    return { ok: true, id: submission.id };
  } catch {
    return { ok: false, code: 'UNKNOWN_ERROR' };
  }
}
