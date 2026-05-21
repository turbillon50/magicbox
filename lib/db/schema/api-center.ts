import { pgTable, uuid, text, timestamp, integer, numeric, boolean } from "drizzle-orm/pg-core";

export const apiKeys = pgTable("api_keys", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull(),
  name: text("name").notNull(),
  prefix: text("prefix").notNull(),
  hashedKey: text("hashed_key").notNull(),
  status: text("status").default("active"),
  lastUsedAt: timestamp("last_used_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const usageEvents = pgTable("usage_events", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull(),
  concept: text("concept").notNull(),
  quantity: integer("quantity").notNull(),
  unitCost: numeric("unit_cost", { precision: 12, scale: 6 }),
  salePrice: numeric("sale_price", { precision: 12, scale: 6 }),
  margin: numeric("margin", { precision: 12, scale: 6 }),
  provider: text("provider"),
  failed: boolean("failed").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const credits = pgTable("credits", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull(),
  balance: numeric("balance", { precision: 12, scale: 4 }).default("0"),
  currency: text("currency").default("USD"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
