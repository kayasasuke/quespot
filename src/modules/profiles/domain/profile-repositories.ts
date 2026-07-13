import type { ActivityItem, Badge, UserProfile } from '@/lib/types';

export type ProfileDetails = Omit<UserProfile, 'badges' | 'recentActivity'>;

export interface UserProfileRepository {
  findById(userId: string): Promise<ProfileDetails | null>;
}

export interface ActivityRepository {
  findRecentByUserId(userId: string, limit?: number): Promise<ActivityItem[]>;
}

export interface BadgeRepository {
  findByUserId(userId: string): Promise<Badge[]>;
}
