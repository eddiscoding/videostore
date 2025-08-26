import { pgTable, varchar } from "drizzle-orm/pg-core";
import { commonColumns } from "@/database/common";

export const usersTable = pgTable("users", {
  ...commonColumns,
  email: varchar({ length: 255 }).notNull().unique(),
  password: varchar().notNull(),
  fullName: varchar({ length: 255 }).notNull(),
});
