import { describe, expect, it } from 'vitest';
import { InMemorySpotSubmissionRepository } from '../infrastructure/in-memory-spot-submission-repository';
import { CreateSpotSubmission } from './create-spot-submission';

describe('CreateSpotSubmission', () => {
  it('publishes a complete spot submission by default', async () => {
    const repository = new InMemorySpotSubmissionRepository();
    const useCase = new CreateSpotSubmission(repository, {
      createId: () => 'spot-1',
      now: () => new Date('2026-07-14T00:00:00.000Z'),
    });

    const submission = await useCase.execute({
      title: '川辺の展望デッキ',
      description: '夕焼けを楽しめるスポットです。',
      category: 'nature',
      area: '世田谷区',
      location: { latitude: 35.6, longitude: 139.6, address: '多摩川付近' },
      media: [{ id: 'image-1', type: 'image', url: '/spot-placeholder.svg' }],
      tags: ['夕焼け', '散歩'],
      registeredBy: 'Test User',
      ownerUserId: 'user-1',
    });

    expect(submission.status).toBe('published');
    expect(submission.publishedAt).toEqual(new Date('2026-07-14T00:00:00.000Z'));
    expect(await repository.findById('spot-1')).toEqual(submission);
  });
});
