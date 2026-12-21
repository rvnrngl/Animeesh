import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FaRegBookmark, FaTrash } from "react-icons/fa";
import { Link, useOutletContext } from "react-router-dom";

import { removeToWatchlist } from "@/features/removeToWatchlist";

export const UserWatchList = () => {
  const { watchList } = useOutletContext();

  if (watchList.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/50 px-4 py-16 text-center">
        <span className="rounded-full bg-orange-400/10 p-5 text-3xl text-orange-400">
          <FaRegBookmark />
        </span>
        <h2 className="mt-5 text-xl font-bold text-zinc-100">
          Your watch list is empty
        </h2>
        <p className="mt-1 max-w-sm text-sm text-zinc-400">
          Open an anime and choose &quot;Add to list&quot; to save it here.
        </p>
        <Link
          to="/trending/page/1"
          className="mt-6 rounded-xl bg-orange-400 px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-orange-300"
        >
          Find something to watch
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {watchList.map((anime) => (
        <WatchListCard key={anime.animeID} anime={anime} />
      ))}
    </ul>
  );
};

const WatchListCard = ({ anime }) => {
  const queryClient = useQueryClient();
  const { mutate, isPending, error } = useMutation({
    mutationFn: () => removeToWatchlist(anime.animeID),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["user"] }),
  });

  return (
    <li className="group relative">
      <Link to={`/watch/${anime.animeID}`} className="block">
        <div className="aspect-[2/3] overflow-hidden rounded-xl bg-zinc-800">
          <img
            src={anime.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <h2 className="mt-2 text-sm font-semibold text-zinc-200 line-clamp-2 group-hover:text-orange-400">
          {anime.title}
        </h2>
      </Link>
      {anime.currentEpisodeNumber > 1 && (
        <p className="text-xs text-zinc-400">
          Episode {anime.currentEpisodeNumber}
        </p>
      )}
      {error && (
        <p role="alert" className="text-xs text-red-300">
          {error.message}
        </p>
      )}
      <button
        type="button"
        onClick={() => mutate()}
        disabled={isPending}
        aria-label={`Remove ${anime.title} from your list`}
        title="Remove from your list"
        className="absolute right-2 top-2 rounded-full bg-zinc-950/80 p-2.5 text-sm text-zinc-200 transition hover:bg-red-500 hover:text-white focus-visible:opacity-100 disabled:opacity-50 lg:opacity-0 lg:group-hover:opacity-100"
      >
        <FaTrash />
      </button>
    </li>
  );
};
