import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ANIME_LISTS } from "@/api/animeLists";

export const useAnimeList = (list, page) =>
  useQuery({
    queryKey: ["list", list, page],
    queryFn: () => ANIME_LISTS[list].fetch(page),
    placeholderData: keepPreviousData, // keep the old cards while loading
  });
