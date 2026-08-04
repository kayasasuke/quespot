import type { QuestProgress } from '../domain/progress';
import type { ProgressRepository } from '../domain/progress-repository';

export class StartQuest {
  constructor(
    private readonly progress: ProgressRepository,
    private readonly now: () => Date = () => new Date()
  ) {}

  async execute(questId: string, totalMissions: number): Promise<QuestProgress> {
    const current = await this.progress.findQuestProgress(questId);
    if (current) return current;

    const now = this.now();
    const progress: QuestProgress = {
      questId,
      completedMissionIds: [],
      totalMissions,
      startedAt: now,
      updatedAt: now,
      completedAt: null,
    };
    await this.progress.saveQuestProgress(progress);
    return progress;
  }
}
