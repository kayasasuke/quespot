import type { ProgressRepository } from '../domain/progress-repository';

export class GetQuestProgress {
  constructor(private readonly progress: ProgressRepository) {}

  execute(questId: string) {
    return this.progress.findQuestProgress(questId);
  }
}
