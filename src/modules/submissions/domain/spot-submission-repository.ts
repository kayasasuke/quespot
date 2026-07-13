import type { SpotSubmission } from './spot-submission';

export interface SpotSubmissionRepository {
  save(submission: SpotSubmission): Promise<void>;
  findById(id: string): Promise<SpotSubmission | null>;
}
