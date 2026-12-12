import { useEffect, useRef, useState } from "react";
import {
    Artwork,
    PAGE_SIZE,
    searchArtworks,
} from "../api/artworks";

export function useArtworks() {
  const [query, setQuery] = useState("");
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(0);
  const [activeQuery, setActiveQuery] = useState("");

  const controller = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => controller.current?.abort();
  }, []);

  async function load(
    searchQuery: string,
    nextPage: number,
    append: boolean
  ) {
    controller.current?.abort();

    const request = new AbortController();
    controller.current = request;

    setLoading(true);
    setError("");

    if (!append) {
      setArtworks([]);
      setHasMore(false);
      setSearched(false);
    }

    try {
      const results = await searchArtworks(
        searchQuery,
        nextPage,
        request.signal
      );

      if (request.signal.aborted) return;

      setArtworks((previous) =>
        append ? [...previous, ...results] : results
      );

      setPage(nextPage);
      setHasMore(results.length === PAGE_SIZE);
      setSearched(true);
    } catch {
      if (!request.signal.aborted) {
        setError(
          "Could not load artworks. Check your connection and try again."
        );
      }
    } finally {
      if (!request.signal.aborted) {
        setLoading(false);
      }
    }
  }

  function search() {
    const value = query.trim();
    setActiveQuery(value);
    return load(value, 0, false);
  }

  function loadMore() {
    if (!loading && hasMore) {
      return load(activeQuery, page + 1, true);
    }
  }

  return {
    query,
    setQuery,
    artworks,
    loading,
    error,
    searched,
    hasMore,
    search,
    loadMore,
  };
}