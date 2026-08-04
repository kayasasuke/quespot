import { describe, expect, it } from 'vitest';
import { CompleteMission } from '@/modules/progress/application/complete-mission';
import { GetQuestProgress } from '@/modules/progress/application/get-quest-progress';
import { StartQuest } from '@/modules/progress/application/start-quest';
import { ToggleSavedQuest } from '@/modules/progress/application/toggle-saved-quest';
import { InMemoryProgressRepository } from '@/modules/progress/infrastructure/in-memory-progress-repository';

describe('progress use cases', () => {
  it('starts a quest once without completing a mission', async () => {
    const repository = new InMemoryProgressRepository();
    const startQuest = new StartQuest(repository, () => new Date('2026-08-01T00:00:00.000Z'));

    const progress = await startQuest.execute('quest-1', 3);

    expect(progress.completedMissionIds).toEqual([]);
    expect(progress.totalMissions).toBe(3);
    expect(progress.startedAt.toISOString()).toBe('2026-08-01T00:00:00.000Z');
  });
  it('toggles a saved quest', async () => {
    const repository = new InMemoryProgressRepository();
    const now = new Date('2026-07-07T00:00:00.000Z');
    const toggle = new ToggleSavedQuest(repository, () => now);

    await expect(toggle.execute('quest-1')).resolves.toEqual({
      questId: 'quest-1',
      savedAt: now,
    });
    await expect(repository.findSavedQuest('quest-1')).resolves.toEqual({
      questId: 'quest-1',
      savedAt: now,
    });

    await expect(toggle.execute('quest-1')).resolves.toBeNull();
    await expect(repository.findSavedQuest('quest-1')).resolves.toBeNull();
  });

  it('records mission completion and completes the quest', async () => {
    const repository = new InMemoryProgressRepository();
    const now = new Date('2026-07-07T00:00:00.000Z');
    const completeMission = new CompleteMission(repository, () => now);
    const getProgress = new GetQuestProgress(repository);

    await completeMission.execute({
      questId: 'quest-1',
      missionId: 'mission-1',
      totalMissions: 2,
    });
    await completeMission.execute({
      questId: 'quest-1',
      missionId: 'mission-2',
      totalMissions: 2,
    });

    await expect(getProgress.execute('quest-1')).resolves.toEqual({
      questId: 'quest-1',
      completedMissionIds: ['mission-1', 'mission-2'],
      totalMissions: 2,
      startedAt: now,
      updatedAt: now,
      completedAt: now,
    });
  });

  it('treats completing the same mission as an idempotent operation', async () => {
    const repository = new InMemoryProgressRepository();
    const completeMission = new CompleteMission(repository);
    const input = {
      questId: 'quest-1',
      missionId: 'mission-1',
      totalMissions: 2,
    };

    await completeMission.execute(input);
    await completeMission.execute(input);

    const progress = await repository.findQuestProgress('quest-1');
    expect(progress?.completedMissionIds).toEqual(['mission-1']);
  });
});
