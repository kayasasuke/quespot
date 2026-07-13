import type { QuestRepository, QuestSearchCriteria } from '../domain/quest-repository';

export class SearchQuests {
  constructor(private readonly quests: QuestRepository) {}

  execute(criteria: QuestSearchCriteria = {}) {
    return this.quests.findMany(criteria);
  }
}
