import type { Artwork } from "../api/artworks";
import { getDatabase } from "./database";

export async function saveFavourite(artwork: Artwork) {
  const db = await getDatabase();

  await db.runAsync(
    `INSERT OR REPLACE INTO favourites
    (id, title, artist, date, description, imageUrl, thumbnailUrl)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      artwork.id,
      artwork.title,
      artwork.artist,
      artwork.date,
      artwork.description,
      artwork.imageUrl,
      artwork.thumbnailUrl,
    ]
  );
}

export async function getFavourites(): Promise<Artwork[]> {
  const db = await getDatabase();

  return await db.getAllAsync<Artwork>(
    "SELECT * FROM favourites ORDER BY title ASC"
  );
}

export async function removeFavourite(id: number) {
  const db = await getDatabase();

  await db.runAsync(
    "DELETE FROM favourites WHERE id = ?",
    [id]
  );
}

export async function isFavourite(id: number): Promise<boolean> {
  const db = await getDatabase();

  const result = await db.getFirstAsync(
    "SELECT id FROM favourites WHERE id = ?",
    [id]
  );

  return result !== null;
}