import { useEffect, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";

import { fetchSchedule } from "@/api/apiRequests";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { timeUntil } from "@/utils/timeUntil";

const dayLabel = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  day: "numeric",
});

// local midnight, `offset` days from today
const dayStart = (offset) => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
};

export const Schedule = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const day = Math.min(Math.max(parseInt(searchParams.get("day")) || 0, 0), 6);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  const start = dayStart(day).getTime() / 1000;
  const end = dayStart(day + 1).getTime() / 1000;
  const query = useQuery({
    queryKey: ["schedule", start],
    queryFn: () => fetchSchedule(start - 1, end), // airingAt_greater is exclusive
    placeholderData: keepPreviousData,
  });

  return (
    <div className="w-screen min-h-screen bg-zinc-950 text-zinc-300 px-4 lg:px-6 pt-5 space-y-6">
      <h1 className="text-xl lg:text-3xl font-bold text-zinc-100">
        Airing schedule
      </h1>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {[0, 1, 2, 3, 4, 5, 6].map((offset) => (
          <button
            key={offset}
            onClick={() => setSearchParams({ day: String(offset) })}
            aria-pressed={offset === day}
            className={cn(
              "flex-shrink-0 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-semibold hover:text-orange-400",
              offset === day &&
                "border-orange-400 bg-orange-400/10 text-orange-400",
            )}
          >
            {offset === 0 ? "Today" : dayLabel.format(dayStart(offset))}
          </button>
        ))}
      </div>

      {query.isPending ? (
        <div className="space-y-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-20 w-full bg-zinc-900" />
          ))}
        </div>
      ) : query.isError ? (
        <p className="text-rose-400">{query.error.message}</p>
      ) : query.data.length === 0 ? (
        <p className="text-zinc-400">Nothing airing.</p>
      ) : (
        <ul
          className={cn(
            "divide-y divide-zinc-800",
            query.isPlaceholderData && "opacity-50",
          )}
        >
          {query.data.map((anime) => {
            const countdown = timeUntil(anime.airingAt, now);
            return (
              <li
                key={`${anime.id}-${anime.episode}`}
                className="flex items-center gap-4 py-3"
              >
                <time
                  dateTime={new Date(anime.airingAt * 1000).toISOString()}
                  className="w-14 flex-shrink-0 text-sm font-semibold text-zinc-100"
                >
                  {new Date(anime.airingAt * 1000).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </time>
                <img
                  src={anime.image}
                  alt=""
                  loading="lazy"
                  className="h-16 w-11 flex-shrink-0 rounded object-cover"
                />
                <div className="min-w-0 flex-grow">
                  <Link
                    to={`/watch/${anime.id}`}
                    className="line-clamp-1 font-semibold text-zinc-100 hover:text-orange-400"
                  >
                    {anime.title.english ?? anime.title.userPreferred}
                  </Link>
                  <p className="text-sm text-zinc-400">
                    Episode {anime.episode}
                  </p>
                </div>
                <span
                  className={cn(
                    "flex-shrink-0 text-sm",
                    countdown ? "text-orange-400" : "text-zinc-500",
                  )}
                >
                  {countdown ? `in ${countdown}` : "Aired"}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
