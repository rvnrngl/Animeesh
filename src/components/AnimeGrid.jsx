import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Cards } from "./Cards";

// shows the loading, error, empty and loaded states of a list query
export const AnimeGrid = ({ query, isRecent = false, emptyText }) => {
  const { data, isPending, isError, isPlaceholderData, refetch } = query;

  if (isError) {
    return (
      <div className="py-16 text-center space-y-3 text-zinc-300">
        <p>Could not load anime. Please wait a moment and try again.</p>
        <button
          onClick={() => refetch()}
          className="rounded-full bg-orange-400 px-4 py-1.5 text-sm font-semibold text-zinc-900"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!isPending && data.results.length < 1) {
    return (
      <p className="py-16 text-center text-zinc-400">
        {emptyText ?? "No anime found."}
      </p>
    );
  }

  return (
    <div
      className={cn(
        "w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-3 lg:gap-4 transition-opacity",
        isPlaceholderData && "opacity-40",
      )}
    >
      {isPending ? (
        Array.from({ length: 12 }, (_, index) => (
          <Skeleton key={index} className="aspect-[2/3] bg-zinc-800" />
        ))
      ) : (
        <Cards animeList={data.results} isRecent={isRecent} />
      )}
    </div>
  );
};
