import { pgTable, text, boolean, timestamp, varchar } from "drizzle-orm/pg-core";
import { z } from "zod";

export const leadsTable = pgTable("leads", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 30 }),
  country: varchar("country", { length: 100 }),
  currentStatus: varchar("current_status", { length: 100 }),
  businessActivity: text("business_activity"),
  revenueRange: varchar("revenue_range", { length: 100 }),
  countriesOfOperation: text("countries_of_operation"),
  objectives: text("objectives").default("[]").notNull(),
  timeline: varchar("timeline", { length: 100 }),
  budgetRange: varchar("budget_range", { length: 100 }),
  message: text("message"),
  status: varchar("status", { length: 100 }).default("Nouveau").notNull(),
  source: varchar("source", { length: 100 }).default("website").notNull(),
  consent: boolean("consent").default(false).notNull(),
  ipHash: varchar("ip_hash", { length: 64 }),
});

export const leadNotesTable = pgTable("lead_notes", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  content: text("content").notNull(),
  leadId: text("lead_id").notNull().references(() => leadsTable.id, { onDelete: "cascade" }),
});

export const blogPostsTable = pgTable("blog_posts", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  slug: varchar("slug", { length: 200 }).unique().notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  excerpt: text("excerpt"),
  content: text("content").default("").notNull(),
  category: varchar("category", { length: 100 }).default("Fiscalité").notNull(),
  coverImage: varchar("cover_image", { length: 500 }),
  published: boolean("published").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const caseStudiesTable = pgTable("case_studies", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  slug: varchar("slug", { length: 200 }).unique().notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  summary: text("summary"),
  initialSituation: text("initial_situation").default("").notNull(),
  objective: text("objective").default("").notNull(),
  strategy: text("strategy").default("").notNull(),
  structureImplemented: text("structure_implemented").default("").notNull(),
  result: text("result").default("").notNull(),
  complianceNote: text("compliance_note").default("").notNull(),
  published: boolean("published").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const newsletterSubscribersTable = pgTable("newsletter_subscribers", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  email: varchar("email", { length: 255 }).unique().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const contactMessagesTable = pgTable("contact_messages", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 30 }),
  subject: varchar("subject", { length: 255 }),
  message: text("message").notNull(),
});

export const insertLeadSchema = z.object({
  firstName: z.string().max(100),
  lastName: z.string().max(100),
  email: z.string().max(255).email(),
  phone: z.string().max(30).optional().nullable(),
  country: z.string().max(100).optional().nullable(),
  currentStatus: z.string().max(100).optional().nullable(),
  businessActivity: z.string().optional().nullable(),
  revenueRange: z.string().max(100).optional().nullable(),
  countriesOfOperation: z.string().optional().nullable(),
  objectives: z.string().default("[]"),
  timeline: z.string().max(100).optional().nullable(),
  budgetRange: z.string().max(100).optional().nullable(),
  message: z.string().optional().nullable(),
  consent: z.boolean().default(false),
});
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leadsTable.$inferSelect;

export const insertLeadNoteSchema = z.object({
  content: z.string(),
  leadId: z.string(),
});
export type InsertLeadNote = z.infer<typeof insertLeadNoteSchema>;
export type LeadNote = typeof leadNotesTable.$inferSelect;

export const insertBlogPostSchema = z.object({
  slug: z.string().max(200),
  title: z.string().max(300),
  excerpt: z.string().optional().nullable(),
  content: z.string().default(""),
  category: z.string().max(100).default("Fiscalité"),
  coverImage: z.string().max(500).optional().nullable(),
  published: z.boolean().default(false),
});
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = typeof blogPostsTable.$inferSelect;

export const insertCaseStudySchema = z.object({
  slug: z.string().max(200),
  title: z.string().max(300),
  summary: z.string().optional().nullable(),
  initialSituation: z.string().default(""),
  objective: z.string().default(""),
  strategy: z.string().default(""),
  structureImplemented: z.string().default(""),
  result: z.string().default(""),
  complianceNote: z.string().default(""),
  published: z.boolean().default(false),
});
export type InsertCaseStudy = z.infer<typeof insertCaseStudySchema>;
export type CaseStudy = typeof caseStudiesTable.$inferSelect;

export const insertNewsletterSubscriberSchema = z.object({
  email: z.string().max(255).email(),
});
export type InsertNewsletterSubscriber = z.infer<typeof insertNewsletterSubscriberSchema>;

export const insertContactMessageSchema = z.object({
  name: z.string().max(255),
  email: z.string().max(255).email(),
  phone: z.string().max(30).optional().nullable(),
  subject: z.string().max(255).optional().nullable(),
  message: z.string(),
});
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
