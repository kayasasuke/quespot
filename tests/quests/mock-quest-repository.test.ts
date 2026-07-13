import { describe, expect, it } from 'vitest';
import { MockQuestRepository } from '@/modules/quests/infrastructure/mock-quest-repository';

describe('MockQuestRepository', () => {
  const repository = new MockQuestRepository();

  it('filters quests by category and sorts them by points', async () => {
    const quests = await repository.findMany({
      category: 'nature',
      sort: 'points',
    });

    expect(quests.length).toBeGreaterThan(0);
    expect(quests.every((quest) => quest.category === 'nature')).toBe(true);
    expect(quests.map((quest) => quest.points)).toEqual(
      [...quests].sort((a, b) => b.points - a.points).map((quest) => quest.points)
    );
  });

  it('returns null for an unknown quest', async () => {
    await expect(repository.findById('missing')).resolves.toBeNull();
  });
});
