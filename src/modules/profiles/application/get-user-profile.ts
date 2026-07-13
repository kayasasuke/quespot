import type { UserProfile } from '@/lib/types';
import type {
  ActivityRepository,
  BadgeRepository,
  UserProfileRepository,
} from '../domain/profile-repositories';

export interface GetUserProfileRepositories {
  profiles: UserProfileRepository;
  activities: ActivityRepository;
  badges: BadgeRepository;
}

export class GetUserProfile {
  constructor(private readonly repositories: GetUserProfileRepositories) {}

  async execute(userId: string): Promise<UserProfile | null> {
    const profile = await this.repositories.profiles.findById(userId);

    if (!profile) return null;

    const [badges, recentActivity] = await Promise.all([
      this.repositories.badges.findByUserId(userId),
      this.repositories.activities.findRecentByUserId(userId),
    ]);

    return {
      ...profile,
      badges,
      recentActivity,
    };
  }
}
