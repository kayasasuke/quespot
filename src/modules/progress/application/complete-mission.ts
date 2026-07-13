import type { QuestProgress } from '../domain/progress';
import type { ProgressRepository } from '../domain/progress-repository';

export interface CompleteMissionInput {
  questId: string;
  missionId: string;
  totalMissions: number;
}

export class CompleteMission {
  constructor(
    private readonly progress: ProgressRepository,
    private readonly now: () => Date = () => new Date()
  ) {}

  async execute(input: CompleteMissionInput): Promise<QuestProgress> {
    const current = await this.progress.findQuestProgress(input.questId);

    if (current?.completedMissionIds.includes(input.missionId)) {
      return current;
    }

    const now = this.now();
    const completedMissionIds = [...(current?.completedMissionIds ?? []), input.missionId];
    const totalMissions = current?.totalMissions ?? input.totalMissions;
    const nextProgress: QuestProgress = {
      questId: input.questId,
      completedMissionIds,
      totalMissions,
      startedAt: current?.startedAt ?? now,
      updatedAt: now,
      completedAt: completedMissionIds.length >= totalMissions ? now : null,
    };

    await this.progress.saveQuestProgress(nextProgress);
    return nextProgress;
  }
}
