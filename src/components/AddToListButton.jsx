import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";

import { addToWatchlist } from "@/features/addToWatchlist";
import { getWatchlist } from "@/features/getWatchlist";
import { removeToWatchlist } from "@/features/removeToWatchlist";

const STYLE =
  "rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 disabled:opacity-60";

export const AddToListButton = ({ anime }) => {
  const userID = window.localStorage.getItem("userID");
  const queryKey = ["watch-list", userID];
  const queryClient = useQueryClient();
  const { data, isPending } = useQuery({
    queryKey,
    queryFn: getWatchlist,
    enabled: Boolean(userID),
  });
  const isSaved = Boolean(
    data?.watchList?.some((item) => String(item.animeID) === anime.id),
  );
  const {
    mutate,
    isPending: isSaving,
    isError,
  } = useMutation({
    mutationFn: () =>
      isSaved ? removeToWatchlist(anime) : addToWatchlist(anime),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });

  if (!userID) {
    return (
      <Link to="/auth" className={STYLE}>
        + Add to list
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => mutate()}
      // without the loaded list we can't tell whether to add or remove
      disabled={isPending || isSaving || data?.error}
      className={STYLE}
    >
      {isError
        ? "Failed, try again"
        : isSaved
          ? "✓ In your list"
          : "+ Add to list"}
    </button>
  );
};
