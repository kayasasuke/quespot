import type { QuestRepository } from '../domain/quest-repository';

export class GetQuest {
  constructor(private readonly quests: QuestRepository) {}

  execute(id: string) {
    return this.quests.findById(id);
  }
}
