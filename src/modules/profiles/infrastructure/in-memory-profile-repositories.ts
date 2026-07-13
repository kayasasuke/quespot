import type { ActivityItem, Badge } from '@/lib/types';
import type {
  ActivityRepository,
  BadgeRepository,
  ProfileDetails,
  UserProfileRepository,
} from '../domain/profile-repositories';

export interface InMemoryProfileData {
  profiles?: ProfileDetails[];
  activities?: Record<string, ActivityItem[]>;
  badges?: Record<string, Badge[]>;
}

export class InMemoryUserProfileRepository implements UserProfileRepository {
  constructor(private readonly profiles: ProfileDetails[] = []) {}

  async findById(userId: string): Promise<ProfileDetails | null> {
    const profile = this.profiles.find(({ id }) => id === userId);
    return profile ? { ...profile } : null;
  }
}

export class InMemoryActivityRepository implements ActivityRepository {
  constructor(private readonly activities: Record<string, ActivityItem[]> = {}) {}

  async findRecentByUserId(userId: string, limit?: number): Promise<ActivityItem[]> {
    const items = [...(this.activities[userId] ?? [])].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    return limit === undefined ? items : items.slice(0, Math.max(0, limit));
  }
}

export class InMemoryBadgeRepository implements BadgeRepository {
  constructor(private readonly badges: Record<string, Badge[]> = {}) {}

  async findByUserId(userId: string): Promise<Badge[]> {
    return (this.badges[userId] ?? []).map((badge) => ({ ...badge }));
  }
}

export function createInMemoryProfileRepositories(data: InMemoryProfileData = {}) {
  return {
    profiles: new InMemoryUserProfileRepository(data.profiles),
    activities: new InMemoryActivityRepository(data.activities),
    badges: new InMemoryBadgeRepository(data.badges),
  };
}
