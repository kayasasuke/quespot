import type {
  MediaObject,
  SpotSubmission,
  SubmissionLocation,
  SubmissionStatus,
} from '../domain/spot-submission';
import type { SpotSubmissionRepository } from '../domain/spot-submission-repository';

export interface CreateSpotSubmissionInput {
  title: string;
  description: string;
  location: SubmissionLocation;
  media?: MediaObject[];
  status?: SubmissionStatus;
}

export interface CreateSpotSubmissionDependencies {
  createId?: () => string;
  now?: () => Date;
}

const defaultCreateId = () => crypto.randomUUID();
const defaultNow = () => new Date();

export class CreateSpotSubmission {
  private readonly createId: () => string;
  private readonly now: () => Date;

  constructor(
    private readonly submissions: SpotSubmissionRepository,
    dependencies: CreateSpotSubmissionDependencies = {}
  ) {
    this.createId = dependencies.createId ?? defaultCreateId;
    this.now = dependencies.now ?? defaultNow;
  }

  async execute(input: CreateSpotSubmissionInput): Promise<SpotSubmission> {
    const submittedAt = this.now();
    const status = input.status ?? 'published';
    const submission: SpotSubmission = {
      id: this.createId(),
      title: input.title,
      description: input.description,
      location: { ...input.location },
      media: (input.media ?? []).map((media) => ({ ...media })),
      status,
      submittedAt,
      publishedAt: status === 'published' ? submittedAt : null,
    };

    await this.submissions.save(submission);
    return submission;
  }
}
