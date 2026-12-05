import { index, integer, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// Kept for non-destructive migration compatibility with 0000_complex_changeling.sql
export const ledgerOverrides = sqliteTable('ledger_overrides', {
  owner: text().notNull(),
  id: text().notNull(),
  revision: integer().notNull(),
  record: text().notNull(),
}, table => [primaryKey({ columns: [table.owner, table.id] })]);

export const competitionOverrides = sqliteTable('competition_overrides', {
  id: text().primaryKey(),
  revision: integer().notNull(),
  record: text().notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const experiencePosts = sqliteTable('experience_posts', {
  id: text().primaryKey(),
  competitionId: text('competition_id').notNull(),
  trackName: text('track_name').notNull(),
  edition: text().notNull(),
  award: text().notNull(),
  title: text().notNull(),
  authorName: text('author_name').notNull(),
  authorGrade: text('author_grade').notNull(),
  // Reserved for future JIFT student ID SSO integration; null in no-login mode
  authorStudentNo: text('author_student_no'),
  prepTimeline: text('prep_timeline').notNull(),
  pitfalls: text().notNull(),
  advice: text().notNull(),
  resourceLinks: text('resource_links').notNull(),
  status: text().notNull(),
  createdAt: text('created_at').notNull(),
  reviewedAt: text('reviewed_at'),
}, table => [
  index('experience_posts_competition_idx').on(table.competitionId),
  index('experience_posts_status_idx').on(table.status),
]);
