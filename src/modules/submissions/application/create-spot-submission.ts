import type {
  MediaObject,
  SpotCategory,
  SpotSubmission,
  SubmissionLocation,
  SubmissionStatus,
} from '../domain/spot-submission';
import type { SpotSubmissionRepository } from '../domain/spot-submission-repository';

export interface CreateSpotSubmissionInput {
  title: string;
  description: string;
  category: SpotCategory;
  area: string;
  location: SubmissionLocation;
  media?: MediaObject[];
  tags?: string[];
  bestTime?: string | null;
  seasonalNote?: string | null;
  registeredBy: string;
  ownerUserId: string;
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
      category: input.category,
      area: input.area,
      location: { ...input.location },
      media: (input.media ?? []).map((media) => ({ ...media })),
      tags: [...(input.tags ?? [])],
      bestTime: input.bestTime ?? null,
      seasonalNote: input.seasonalNote ?? null,
      registeredBy: input.registeredBy,
      ownerUserId: input.ownerUserId,
      status,
      submittedAt,
      publishedAt: status === 'published' ? submittedAt : null,
    };

    await this.submissions.save(submission);
    return submission;
  }
}
