import { pgTable, text, uuid, boolean, integer, timestamp } from "drizzle-orm/pg-core";

export const tasks = pgTable("tasks", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  description: text("description"),
  isCompleted: boolean("is_completed").default(false),
  priority: integer("priority").default(1), // 1: low, 2: med, 3: high
  createdAt: timestamp("created_at").defaultNow(),
  userId: text("user_id").notNull(),
});
