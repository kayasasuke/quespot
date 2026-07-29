import type { SpotSubmission } from '../domain/spot-submission';
import type { SpotSubmissionRepository } from '../domain/spot-submission-repository';

const cloneSubmission = (submission: SpotSubmission): SpotSubmission => ({
  ...submission,
  location: { ...submission.location },
  media: submission.media.map((media) => ({ ...media })),
  tags: [...submission.tags],
  submittedAt: new Date(submission.submittedAt),
  publishedAt: submission.publishedAt ? new Date(submission.publishedAt) : null,
});

export class InMemorySpotSubmissionRepository implements SpotSubmissionRepository {
  private readonly submissions = new Map<string, SpotSubmission>();

  async save(submission: SpotSubmission): Promise<void> {
    this.submissions.set(submission.id, cloneSubmission(submission));
  }

  async findById(id: string): Promise<SpotSubmission | null> {
    const submission = this.submissions.get(id);
    return submission ? cloneSubmission(submission) : null;
  }
}
