import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { ANIME_LISTS } from "@/api/animeLists";
import { AnimeGrid } from "@/components/AnimeGrid";
import { PaginateButtons } from "@/components/PaginateButtons";
import { useAnimeList } from "@/hooks/useAnimeList";

export const AnimeList = ({ list }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const page = parseInt(id) || 1;
  const query = useAnimeList(list, page);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [list, page]);

  return (
    <div className="w-screen min-h-screen bg-zinc-950 px-4 lg:px-6 pt-5 space-y-6">
      <h1 className="text-xl lg:text-3xl font-bold text-zinc-100">
        {ANIME_LISTS[list].title}
      </h1>
      <AnimeGrid query={query} isRecent={list === "recent"} />
      {query.data && (
        <PaginateButtons
          page={page}
          hasNextPage={query.data.hasNextPage}
          onChange={(next) => navigate(`/${list}/page/${next}`)}
        />
      )}
    </div>
  );
};
