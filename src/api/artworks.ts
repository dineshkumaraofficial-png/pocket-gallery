const API_URL = "https://openaccess-api.clevelandart.org/api/artworks";

export const PAGE_SIZE = 20;

export interface Artwork {
  id: number;
  title: string;
  artist: string;
  date: string;
  description: string;
  imageUrl: string | null;
  thumbnailUrl: string | null;
}

interface MuseumArtwork {
  id: number;
  title?: string;
  creators?: { description?: string }[];
  creation_date?: string;
  description?: string;
  images?: {
    web?: { url?: string };
    print?: { url?: string };
  };
}

export async function searchArtworks(
  query: string,
  page: number = 0,
  signal?: AbortSignal
): Promise<Artwork[]> {
  const params = new URLSearchParams({
    q: query.trim(),
    limit: String(PAGE_SIZE),
    skip: String(page * PAGE_SIZE),
    has_image: "1",
  });

  const response = await fetch(
    `${API_URL}?${params.toString()}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(
      "Unable to load artworks. Please try again."
    );
  }

  const result = await response.json();

  return (result.data as MuseumArtwork[]).map((item) => ({
    id: item.id,
    title: item.title || "Untitled artwork",
    artist:
      item.creators?.[0]?.description || "Unknown artist",
    date: item.creation_date || "Date unknown",
    description:
  item.description?.replace(/<[^>]*>/g, "").trim() ||
  "No description available.",
    imageUrl:
      item.images?.print?.url ||
      item.images?.web?.url ||
      null,
    thumbnailUrl: item.images?.web?.url || null,
  }));
}