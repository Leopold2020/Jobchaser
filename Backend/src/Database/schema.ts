import { relations, sql } from 'drizzle-orm';
import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const jobs = pgTable('jobs', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  company: varchar('company', { length: 150 }).notNull(),
  logo: text('logo').default(''),
  position: varchar('position', { length: 150 }).notNull(),
  role: varchar('role', { length: 80 }).default('Frontend'),
  level: varchar('level', { length: 80 }).default(''),
  postedAt: varchar('posted_at', { length: 50 }).default('Nyss'),
  contract: varchar('contract', { length: 50 }).notNull(),
  location: varchar('location', { length: 120 }).notNull(),
  languages: text('languages')
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  tools: text('tools')
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  jobs: many(jobs),
}));

export const jobsRelations = relations(jobs, ({ one }) => ({
  user: one(users, {
    fields: [jobs.userId],
    references: [users.id],
  }),
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Job = typeof jobs.$inferSelect;
export type NewJob = typeof jobs.$inferInsert;
