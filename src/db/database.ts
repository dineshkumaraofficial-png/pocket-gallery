import * as SQLite from "expo-sqlite";

let database: SQLite.SQLiteDatabase | null = null;

export async function getDatabase() {
  if (!database) {
    database = await SQLite.openDatabaseAsync(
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
    `);
  }

  return database;
}