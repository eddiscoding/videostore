import { boolean, timestamp, uuid } from "drizzle-orm/pg-core";

const commonColumns = {
  id: uuid().defaultRandom().primaryKey(),
  isActive: boolean().default(true).notNull(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
  deletedAt: timestamp(),
};

export { commonColumns };
