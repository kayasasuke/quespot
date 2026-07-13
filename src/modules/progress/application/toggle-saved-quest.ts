import type { SavedQuest } from '../domain/progress';
import type { ProgressRepository } from '../domain/progress-repository';

export class ToggleSavedQuest {
  constructor(
    private readonly progress: ProgressRepository,
    private readonly now: () => Date = () => new Date()
  ) {}

  async execute(questId: string): Promise<SavedQuest | null> {
    const savedQuest = await this.progress.findSavedQuest(questId);

    if (savedQuest) {
      await this.progress.removeSavedQuest(questId);
      return null;
    }

    const nextSavedQuest = {
      questId,
      savedAt: this.now(),
    };
    await this.progress.saveQuest(nextSavedQuest);
    return nextSavedQuest;
  }
}
