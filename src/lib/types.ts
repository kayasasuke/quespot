export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type QuestCategory =
  | 'nature'
  | 'food'
  | 'history'
  | 'art'
  | 'nightscape'
  | 'seasonal'
  | 'urban';
export type QuestStatus = 'active' | 'completed' | 'saved';
export type BadgeRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface Location {
  lat: number;
  lng: number;
  address: string;
  area: string;
}

export interface MissionStep {
  id: string;
  order: number;
  title: string;
  description: string;
  hint?: string;
  imageRequired: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
  aiSummary?: string;
}

export interface Spot {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  location: Location;
  imageUrl: string;
  registeredBy: string;
  registeredAt: string;
  tags: string[];
  bestTime?: string;
  seasonalNote?: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  difficulty: DifficultyLevel;
  category: QuestCategory;
  estimatedTime: string;
  distance: string;
  points: number;
  thumbnailUrl: string;
  coverImageUrl: string;
  spots: Spot[];
  missions: MissionStep[];
  completions: number;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  createdBy: string;
  createdAt: string;
  tags: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  aiInsight?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: BadgeRarity;
  earnedAt?: string;
  progress?: number;
  maxProgress?: number;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
  level: number;
  xp: number;
  nextLevelXp: number;
  totalPoints: number;
  completedQuests: number;
  registeredSpots: number;
  badges: Badge[];
  recentActivity: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  type: 'completed' | 'registered' | 'reviewed' | 'badge';
  title: string;
  subtitle: string;
  timestamp: string;
  iconType: QuestCategory | 'badge' | 'review';
}

export interface FilterOptions {
  category: QuestCategory | 'all';
  difficulty: DifficultyLevel | 'all';
  area: string;
  sortBy: 'popular' | 'new' | 'rating' | 'points';
}
