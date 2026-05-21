import { pgTable, uuid, text, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";

export const appUsers = pgTable("app_users", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkUserId: text("clerk_user_id").unique(),
  email: text("email").notNull(),
  displayName: text("display_name"),
  phone: text("phone"),
  avatarUrl: text("avatar_url"),
  role: text("role").notNull().default("customer"),
  preferences: jsonb("preferences"),
  language: text("language").default("en"),
  timezone: text("timezone").default("UTC"),
  notificationPrefs: jsonb("notification_prefs"),
  apiAccessEnabled: boolean("api_access_enabled").default(false),
  accountStatus: text("account_status").default("active"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const userPermissions = pgTable("user_permissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull(),
  permission: text("permission").notNull(),
  granted: boolean("granted").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
