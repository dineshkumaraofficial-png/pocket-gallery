
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as SQLite from "expo-sqlite";
import * as schema from "./schema";

async function initializeDatabase() {
  const database = await SQLite.openDatabaseAsync(
    "pocket-gallery.db"
  );

  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS favourites (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      artist TEXT NOT NULL,
      date TEXT,
      description TEXT,
      imageUrl TEXT,
      thumbnailUrl TEXT
    );

    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY,
      highContrast INTEGER NOT NULL DEFAULT 0,
      dataSaver INTEGER NOT NULL DEFAULT 0
    );

    INSERT OR IGNORE INTO settings (
      id, highContrast, dataSaver
    ) VALUES (1, 0, 0);
  `);

  return drizzle(database, { schema });
}

let databasePromise:
  | ReturnType<typeof initializeDatabase>
  | null = null;

export async function getDatabase() {
  if (!databasePromise) {
    databasePromise = initializeDatabase().catch((error) => {
      databasePromise = null;
      throw error;
    });
  }

  return databasePromise;
}
