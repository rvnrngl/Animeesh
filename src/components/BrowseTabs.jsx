import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import { useAnimeList } from "@/hooks/useAnimeList";
import { cn } from "@/lib/utils";
import { AnimeGrid } from "./AnimeGrid";

const TABS = [
  { label: "Newest", list: "recent" },
  { label: "Popular", list: "popular" },
  { label: "Top rated", list: "top-rated" },
];

const PAGE_BUTTON =
  "p-3 text-zinc-300 enabled:hover:text-orange-400 disabled:text-zinc-600";

export const BrowseTabs = () => {
  const [list, setList] = useState("recent");
  const [page, setPage] = useState(1);
  const query = useAnimeList(list, page);

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
          {TABS.map((tab) => (
            <button
              key={tab.list}
              onClick={() => {
                setList(tab.list);
                setPage(1);
              }}
              aria-pressed={tab.list === list}
              className={cn(
                "whitespace-nowrap px-3 py-2.5 text-xs font-semibold uppercase text-zinc-300 hover:text-orange-400 sm:px-5",
                tab.list === list &&
                  "bg-orange-400 text-zinc-900 hover:text-zinc-900",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="flex items-center rounded-lg border border-zinc-800 bg-zinc-900 text-xs">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page <= 1}
            aria-label="Previous page"
            className={PAGE_BUTTON}
          >
            <FaChevronLeft />
          </button>
          <span className="min-w-6 text-center text-zinc-300">{page}</span>
          <button
            onClick={() => setPage(page + 1)}
            disabled={!query.data?.hasNextPage || query.isPlaceholderData}
            aria-label="Next page"
            className={PAGE_BUTTON}
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
      <AnimeGrid query={query} isRecent={list === "recent"} />
    </section>
  );
};
