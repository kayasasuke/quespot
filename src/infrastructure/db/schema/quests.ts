import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  real,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';
import { users } from './auth';

export const questDifficulty = pgEnum('quest_difficulty', ['easy', 'medium', 'hard']);
export const questCategory = pgEnum('quest_category', [
  'nature',
  'food',
  'history',
  'art',
  'nightscape',
  'seasonal',
  'urban',
]);
export const publicationStatus = pgEnum('publication_status', [
  'draft',
  'pending_review',
  'published',
  'rejected',
  'hidden',
]);
export const questReportReason = pgEnum('quest_report_reason', [
  'incorrect_information',
  'inappropriate_content',
  'closed_or_unavailable',
  'other',
]);

export const quests = pgTable(
  'quests',
  {
    id: text('id').primaryKey(),
    title: text('title').notNull(),
    shortDescription: text('short_description').notNull(),
    description: text('description').notNull(),
    difficulty: questDifficulty('difficulty').notNull(),
    category: questCategory('category').notNull(),
    estimatedTime: text('estimated_time').notNull(),
    distance: text('distance').notNull(),
    points: integer('points').notNull().default(0),
    thumbnailUrl: text('thumbnail_url').notNull(),
    coverImageUrl: text('cover_image_url').notNull(),
    completions: integer('completions').notNull().default(0),
    rating: real('rating').notNull().default(0),
    reviewCount: integer('review_count').notNull().default(0),
    createdBy: text('created_by').notNull(),
    creatorUserId: text('creator_user_id').references(() => users.id, {
      onDelete: 'set null',
    }),
    tags: jsonb('tags').$type<string[]>().notNull().default([]),
    isNew: boolean('is_new').notNull().default(false),
    isFeatured: boolean('is_featured').notNull().default(false),
    aiInsight: text('ai_insight'),
    status: publicationStatus('status').notNull().default('published'),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index('quests_status_created_at_idx').on(table.status, table.createdAt),
    index('quests_category_idx').on(table.category),
  ]
);

export const spots = pgTable(
  'spots',
  {
    id: text('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    category: questCategory('category').notNull(),
    latitude: real('latitude').notNull(),
    longitude: real('longitude').notNull(),
    address: text('address').notNull(),
    area: text('area').notNull(),
    imageUrl: text('image_url').notNull(),
    registeredBy: text('registered_by').notNull(),
    ownerUserId: text('owner_user_id').references(() => users.id, {
      onDelete: 'set null',
    }),
    tags: jsonb('tags').$type<string[]>().notNull().default([]),
    bestTime: text('best_time'),
    seasonalNote: text('seasonal_note'),
    status: publicationStatus('status').notNull().default('published'),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index('spots_status_created_at_idx').on(table.status, table.createdAt),
    index('spots_category_idx').on(table.category),
  ]
);

export const questSpots = pgTable(
  'quest_spots',
  {
    questId: text('quest_id')
      .notNull()
      .references(() => quests.id, { onDelete: 'cascade' }),
    spotId: text('spot_id')
      .notNull()
      .references(() => spots.id, { onDelete: 'cascade' }),
    order: integer('order').notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.questId, table.spotId] }),
    index('quest_spots_quest_order_idx').on(table.questId, table.order),
  ]
);

export const missions = pgTable(
  'missions',
  {
    id: text('id').primaryKey(),
    questId: text('quest_id')
      .notNull()
      .references(() => quests.id, { onDelete: 'cascade' }),
    order: integer('order').notNull(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    hint: text('hint'),
    imageRequired: boolean('image_required').notNull().default(false),
  },
  (table) => [index('missions_quest_order_idx').on(table.questId, table.order)]
);

export const reviews = pgTable(
  'reviews',
  {
    id: text('id').primaryKey(),
    questId: text('quest_id')
      .notNull()
      .references(() => quests.id, { onDelete: 'cascade' }),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    rating: integer('rating').notNull(),
    comment: text('comment').notNull(),
    aiSummary: text('ai_summary'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index('reviews_quest_created_at_idx').on(table.questId, table.createdAt),
    index('reviews_user_id_idx').on(table.userId),
  ]
);

export const questReports = pgTable(
  'quest_reports',
  {
    id: text('id').primaryKey(),
    questId: text('quest_id')
      .notNull()
      .references(() => quests.id, { onDelete: 'cascade' }),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    reason: questReportReason('reason').notNull(),
    details: text('details'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index('quest_reports_quest_created_at_idx').on(table.questId, table.createdAt),
    index('quest_reports_user_id_idx').on(table.userId),
  ]
);
