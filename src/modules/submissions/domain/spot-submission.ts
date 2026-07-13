export type SubmissionStatus = 'published' | 'pending_review' | 'rejected';

export type MediaType = 'image' | 'video';

export interface MediaObject {
  id: string;
  type: MediaType;
  url: string;
  alt?: string;
}

export interface SubmissionLocation {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface SpotSubmission {
  id: string;
  title: string;
  description: string;
  location: SubmissionLocation;
  media: MediaObject[];
  status: SubmissionStatus;
  submittedAt: Date;
  publishedAt: Date | null;
}
