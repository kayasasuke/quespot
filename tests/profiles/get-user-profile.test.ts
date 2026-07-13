import { describe, expect, it } from 'vitest';
import { GetUserProfile } from '@/modules/profiles/application/get-user-profile';
import { createInMemoryProfileRepositories } from '@/modules/profiles/infrastructure/in-memory-profile-repositories';

const profile = {
  id: 'user-1',
  name: 'テストユーザー',
  level: 3,
  xp: 120,
  nextLevelXp: 200,
  totalPoints: 480,
  completedQuests: 4,
  registeredSpots: 2,
};

describe('GetUserProfile', () => {
  it('combines profile details, badges, and recent activities', async () => {
    const repositories = createInMemoryProfileRepositories({
      profiles: [profile],
      badges: {
        'user-1': [
          {
            id: 'badge-1',
            name: '探検家',
            description: '最初のクエストを達成',
            icon: 'compass',
            rarity: 'common',
          },
        ],
      },
      activities: {
        'user-1': [
          {
            id: 'activity-old',
            type: 'registered',
            title: 'スポット登録',
            subtitle: '古い活動',
            timestamp: '2026-01-01T00:00:00.000Z',
            iconType: 'urban',
          },
          {
            id: 'activity-new',
            type: 'completed',
            title: 'クエスト達成',
            subtitle: '新しい活動',
            timestamp: '2026-02-01T00:00:00.000Z',
            iconType: 'nature',
          },
        ],
      },
    });

    const result = await new GetUserProfile(repositories).execute('user-1');

    expect(result).toMatchObject(profile);
    expect(result?.badges).toHaveLength(1);
    expect(result?.recentActivity.map(({ id }) => id)).toEqual(['activity-new', 'activity-old']);
  });

  it('returns null without loading related data for an unknown user', async () => {
    const repositories = createInMemoryProfileRepositories();

    await expect(new GetUserProfile(repositories).execute('missing')).resolves.toBeNull();
  });
});
