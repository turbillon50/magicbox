import { pgTable, uuid, text, timestamp, jsonb } from "drizzle-orm/pg-core";

export const conversations = pgTable("conversations", {
  id: uuid("id").primaryKey().defaultRandom(),
  subject: text("subject"),
  participants: jsonb("participants").$type<string[]>(),
  channel: text("channel").default("in_app"),
  status: text("status").default("open"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const messages = pgTable("messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  conversationId: uuid("conversation_id").notNull(),
  fromUserId: uuid("from_user_id"),
  body: text("body").notNull(),
  channel: text("channel").default("in_app"),
  deliveryStatus: text("delivery_status").default("queued"),
  readAt: timestamp("read_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const announcements = pgTable("announcements", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  body: text("body").notNull(),
  audienceSelector: jsonb("audience_selector"),
  channels: jsonb("channels").$type<string[]>(),
  scheduledFor: timestamp("scheduled_for"),
  sentAt: timestamp("sent_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
