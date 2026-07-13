import type { QuestProgress, SavedQuest } from '../domain/progress';
import type { ProgressRepository } from '../domain/progress-repository';

const cloneSavedQuest = (savedQuest: SavedQuest): SavedQuest => ({
  ...savedQuest,
  savedAt: new Date(savedQuest.savedAt),
});

const cloneProgress = (progress: QuestProgress): QuestProgress => ({
  ...progress,
  completedMissionIds: [...progress.completedMissionIds],
  startedAt: new Date(progress.startedAt),
  updatedAt: new Date(progress.updatedAt),
  completedAt: progress.completedAt ? new Date(progress.completedAt) : null,
});

export class InMemoryProgressRepository implements ProgressRepository {
  private readonly savedQuests = new Map<string, SavedQuest>();
  private readonly questProgress = new Map<string, QuestProgress>();

  async findSavedQuest(questId: string): Promise<SavedQuest | null> {
    const savedQuest = this.savedQuests.get(questId);
    return savedQuest ? cloneSavedQuest(savedQuest) : null;
  }

  async saveQuest(savedQuest: SavedQuest): Promise<void> {
    this.savedQuests.set(savedQuest.questId, cloneSavedQuest(savedQuest));
  }

  async removeSavedQuest(questId: string): Promise<void> {
    this.savedQuests.delete(questId);
  }

  async findQuestProgress(questId: string): Promise<QuestProgress | null> {
    const progress = this.questProgress.get(questId);
    return progress ? cloneProgress(progress) : null;
  }

  async saveQuestProgress(progress: QuestProgress): Promise<void> {
    this.questProgress.set(progress.questId, cloneProgress(progress));
  }
}
