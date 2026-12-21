import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";

import { addToWatchlist } from "@/features/addToWatchlist";
import { removeToWatchlist } from "@/features/removeToWatchlist";
import { UseFetchUserInfo } from "@/hooks/UseFetchUserInfo";

const STYLE =
  "rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 disabled:opacity-60";

export const AddToListButton = ({ anime }) => {
  const queryClient = useQueryClient();
  const { data: user } = UseFetchUserInfo();
  const isSaved = user?.watchList.some((item) => item.animeID === anime.id);
  const { mutate, isPending, error } = useMutation({
    mutationFn: () =>
      isSaved ? removeToWatchlist(anime.id) : addToWatchlist(anime),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["user"] }),
  });

  if (!window.localStorage.getItem("userID")) {
    return (
      <Link to="/auth" className={STYLE}>
        + Add to list
      </Link>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => mutate()}
        // without the loaded list we can't tell whether to add or remove
        disabled={!user || isPending}
        className={STYLE}
      >
        {isSaved ? "✓ In your list" : "+ Add to list"}
      </button>
      {error && (
        <p role="alert" className="w-full text-sm text-red-300">
          {error.message}
        </p>
      )}
    </>
  );
};
