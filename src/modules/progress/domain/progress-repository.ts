import type { QuestProgress, SavedQuest } from './progress';

export interface ProgressRepository {
  findSavedQuest(questId: string): Promise<SavedQuest | null>;
  saveQuest(savedQuest: SavedQuest): Promise<void>;
  removeSavedQuest(questId: string): Promise<void>;
  findQuestProgress(questId: string): Promise<QuestProgress | null>;
  saveQuestProgress(progress: QuestProgress): Promise<void>;
}
