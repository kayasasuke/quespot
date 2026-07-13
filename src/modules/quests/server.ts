import { GetQuest } from './application/get-quest';
import { SearchQuests } from './application/search-quests';
import { DrizzleQuestRepository } from './infrastructure/drizzle-quest-repository';

const questRepository = new DrizzleQuestRepository();

export const getQuest = new GetQuest(questRepository);
export const searchQuests = new SearchQuests(questRepository);
