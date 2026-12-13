
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const favourites = sqliteTable("favourites", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  artist: text("artist").notNull(),
  date: text("date"),
  description: text("description"),
  imageUrl: text("imageUrl"),
  thumbnailUrl: text("thumbnailUrl"),
});

export const settings = sqliteTable("settings", {
  id: integer("id").primaryKey(),
  highContrast: integer("highContrast", {
    mode: "boolean",
  }).notNull().default(false),
  dataSaver: integer("dataSaver", {
    mode: "boolean",
  }).notNull().default(false),
});
