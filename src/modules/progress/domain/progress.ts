export interface SavedQuest {
  questId: string;
  savedAt: Date;
}

export interface QuestProgress {
  questId: string;
  completedMissionIds: string[];
  totalMissions: number;
  startedAt: Date;
  updatedAt: Date;
  completedAt: Date | null;
}
