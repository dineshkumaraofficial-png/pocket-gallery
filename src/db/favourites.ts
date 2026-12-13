import { asc, eq } from "drizzle-orm";
import type { Artwork } from "../api/artworks";
import { downloadArtworkImage } from "../utils/imageStorage";
import { getDatabase } from "./database";
import { favourites } from "./schema";


export async function saveFavourite(artwork: Artwork) {
  const db = await getDatabase();

  const values = {
    id: artwork.id,
    title: artwork.title,
    artist: artwork.artist,
    date: artwork.date,
    description: artwork.description,
    imageUrl: artwork.imageUrl,
    thumbnailUrl: artwork.thumbnailUrl,
  };

  await db
    .insert(favourites)
    .values(values)
    .onConflictDoUpdate({
      target: favourites.id,
      set: values,
    })
    .run();

  await downloadArtworkImage(
    artwork.id,
    artwork.imageUrl || artwork.thumbnailUrl || null
  );
}

export async function getFavourites(): Promise<Artwork[]> {
  const db = await getDatabase();

  const rows = await db
    .select()
    .from(favourites)
    .orderBy(asc(favourites.title))
    .all();

  return rows.map((row) => ({
    ...row,
    date: row.date ?? "",
    description:
  row.description?.replace(/<[^>]*>/g, "").trim() ||
  "No description available.",
    imageUrl: row.imageUrl ?? "",
    thumbnailUrl: row.thumbnailUrl ?? "",
  }));

}

export async function removeFavourite(id: number) {
  const db = await getDatabase();

  await db
    .delete(favourites)
    .where(eq(favourites.id, id))
    .run();
}

export async function isFavourite(id: number): Promise<boolean> {
  const db = await getDatabase();

  const result = await db
    .select({ id: favourites.id })
    .from(favourites)
    .where(eq(favourites.id, id))
    .get();

  return result !== undefined;
}