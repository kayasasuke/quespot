import { MOCK_QUESTS } from '@/lib/mock-data';
import type { Quest } from '@/lib/types';
import type { QuestRepository, QuestSearchCriteria } from '../domain/quest-repository';

export class MockQuestRepository implements QuestRepository {
  async findById(id: string): Promise<Quest | null> {
    return MOCK_QUESTS.find((quest) => quest.id === id) ?? null;
  }

  async findMany(criteria: QuestSearchCriteria = {}): Promise<Quest[]> {
    let quests = [...MOCK_QUESTS];
    const search = criteria.search?.trim().toLocaleLowerCase('ja');

    if (search) {
      quests = quests.filter(
        (quest) =>
          quest.title.toLocaleLowerCase('ja').includes(search) ||
          quest.shortDescription.toLocaleLowerCase('ja').includes(search) ||
          quest.tags.some((tag) => tag.toLocaleLowerCase('ja').includes(search))
      );
    }

    if (criteria.category) {
      quests = quests.filter((quest) => quest.category === criteria.category);
    }

    if (criteria.difficulty) {
      quests = quests.filter((quest) => quest.difficulty === criteria.difficulty);
    }

    quests.sort((a, b) => {
      if (criteria.sort === 'new') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (criteria.sort === 'rating') return b.rating - a.rating;
      if (criteria.sort === 'points') return b.points - a.points;
      return b.completions - a.completions;
    });

    return criteria.limit ? quests.slice(0, criteria.limit) : quests;
  }
}
