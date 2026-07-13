import { bigint, index, pgEnum, pgTable, text, timestamp } from 'drizzle-orm/pg-core';
import { users } from './auth';

export const mediaPurpose = pgEnum('media_purpose', ['spot', 'mission_evidence', 'profile']);

export const mediaObjects = pgTable(
  'media_objects',
  {
    id: text('id').primaryKey(),
    ownerUserId: text('owner_user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    objectKey: text('object_key').notNull().unique(),
    purpose: mediaPurpose('purpose').notNull(),
    mimeType: text('mime_type').notNull(),
    sizeBytes: bigint('size_bytes', { mode: 'number' }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('media_objects_owner_created_at_idx').on(table.ownerUserId, table.createdAt)]
);
