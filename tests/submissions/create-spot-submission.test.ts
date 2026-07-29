import { describe, expect, it } from 'vitest';
import { CreateSpotSubmission } from '@/modules/submissions/application/create-spot-submission';
import { InMemorySpotSubmissionRepository } from '@/modules/submissions/infrastructure/in-memory-spot-submission-repository';

describe('CreateSpotSubmission', () => {
  const now = new Date('2026-07-07T00:00:00.000Z');

  it('publishes and persists a submission immediately by default', async () => {
    const repository = new InMemorySpotSubmissionRepository();
    const createSubmission = new CreateSpotSubmission(repository, {
      createId: () => 'submission-1',
      now: () => now,
    });

    const submission = await createSubmission.execute({
      title: '川沿いの桜並木',
      description: '春に見頃を迎える散歩道です。',
      category: 'nature',
      area: '千代田区',
      location: { latitude: 35.6812, longitude: 139.7671 },
      media: [
        {
          id: 'media-1',
          type: 'image',
          url: 'https://example.com/sakura.jpg',
          alt: '桜並木',
        },
      ],
      registeredBy: 'テストユーザー',
      ownerUserId: 'user-1',
    });

    expect(submission).toMatchObject({
      id: 'submission-1',
      status: 'published',
      submittedAt: now,
      publishedAt: now,
    });
    await expect(repository.findById('submission-1')).resolves.toEqual(submission);
  });

  it('does not set a publication date when review is requested', async () => {
    const repository = new InMemorySpotSubmissionRepository();
    const createSubmission = new CreateSpotSubmission(repository, {
      createId: () => 'submission-2',
      now: () => now,
    });

    const submission = await createSubmission.execute({
      title: '新しいスポット',
      description: '確認が必要な投稿です。',
      category: 'urban',
      area: '渋谷区',
      location: { latitude: 35, longitude: 139 },
      registeredBy: 'テストユーザー',
      ownerUserId: 'user-1',
      status: 'pending_review',
    });

    expect(submission.status).toBe('pending_review');
    expect(submission.publishedAt).toBeNull();
  });
});
