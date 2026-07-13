import type { DifficultyLevel, Quest, QuestCategory } from '@/lib/types';

export type QuestSort = 'popular' | 'new' | 'rating' | 'points';

export interface QuestSearchCriteria {
  search?: string;
  category?: QuestCategory;
  difficulty?: DifficultyLevel;
  sort?: QuestSort;
  limit?: number;
}

export interface QuestRepository {
  findById(id: string): Promise<Quest | null>;
  findMany(criteria?: QuestSearchCriteria): Promise<Quest[]>;
}
