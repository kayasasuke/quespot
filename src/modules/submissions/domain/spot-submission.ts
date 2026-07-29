export type SubmissionStatus = 'published' | 'pending_review' | 'rejected';

export const spotCategories = [
  'nature',
  'food',
  'history',
  'art',
  'nightscape',
  'seasonal',
  'urban',
] as const;

export type SpotCategory = (typeof spotCategories)[number];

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
  category: SpotCategory;
  area: string;
  location: SubmissionLocation;
  media: MediaObject[];
  tags: string[];
  bestTime: string | null;
  seasonalNote: string | null;
  registeredBy: string;
  ownerUserId: string;
  status: SubmissionStatus;
  submittedAt: Date;
  publishedAt: Date | null;
}
