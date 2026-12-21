import { useEffect } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";

import { fetchAdvancedSearch } from "@/api/apiRequests";
import { AnimeGrid } from "@/components/AnimeGrid";
import { GenreFilter } from "@/components/GenreFilter";
import { PaginateButtons } from "@/components/PaginateButtons";
import { parseGenres } from "@/utils/genres";

export const Genres = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const genres = parseGenres(searchParams.get("filter"));
  const page = parseInt(searchParams.get("page")) || 1;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const query = useQuery({
    queryKey: ["genres", genres, page],
    queryFn: () =>
      fetchAdvancedSearch(
        undefined,
        "ANIME",
        page,
        30,
        undefined,
        ["POPULARITY_DESC"],
        genres.length > 0 ? genres : undefined,
      ),
    placeholderData: keepPreviousData, // keep the old cards while filtering
  });

  const update = (selected, nextPage) =>
    setSearchParams({
      filter: JSON.stringify(selected),
      page: String(nextPage),
    });

  return (
    <div className="w-screen min-h-screen bg-zinc-950 text-zinc-300 px-4 lg:px-6 pt-5 space-y-6">
      <div className="space-y-3">
        <div>
          <h1 className="text-xl lg:text-3xl font-bold text-zinc-100">
            Browse by genre
          </h1>
          <p className="text-sm text-zinc-400">
            {genres.length > 1
              ? "Showing anime that match all selected genres."
              : "Pick one or more genres."}
          </p>
        </div>
        <GenreFilter
          selected={genres}
          onChange={(selected) => update(selected, 1)}
        />
      </div>

      <AnimeGrid
        query={query}
        emptyText="No anime match all of these genres. Try removing one."
      />
      {query.data?.results.length > 0 && (
        <PaginateButtons
          page={page}
          hasNextPage={query.data.hasNextPage}
          onChange={(next) => update(genres, next)}
        />
      )}
    </div>
  );
};
