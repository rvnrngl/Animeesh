import { useQuery } from "@tanstack/react-query";
import { FaChevronRight, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

import { fetchSidebarLists } from "@/api/apiRequests";
import { Skeleton } from "@/components/ui/skeleton";

export const HomeSidebar = () => {
  const { data, isPending, isError } = useQuery({
    queryKey: ["sidebar"],
    queryFn: fetchSidebarLists,
  });

  if (isError) return null; // extra content, the page works without it

  return (
    <aside className="grid content-start gap-6 md:grid-cols-2 lg:grid-cols-1">
      <SideCard
        title="Top airing"
        to="/airing/page/1"
        animeList={data?.airing}
        isPending={isPending}
      />
      <SideCard
        title="Upcoming"
        to="/upcoming/page/1"
        animeList={data?.upcoming}
        isPending={isPending}
      />
    </aside>
  );
};

const SideCard = ({ title, to, animeList, isPending }) => (
  <section className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
    <Link
      to={to}
      className="mb-3 flex items-center gap-2 font-bold uppercase text-zinc-100 hover:text-orange-400"
    >
      <FaChevronRight className="text-xs" />
      <h2>{title}</h2>
    </Link>
    <ul className="space-y-2">
      {isPending
        ? Array.from({ length: 5 }, (_, index) => (
            <Skeleton key={index} className="h-24 bg-zinc-800" />
          ))
        : animeList.map((anime) => (
            <li key={anime.id}>
              <Link
                to={`/watch/${anime.id}`}
                className="group flex items-center gap-3 overflow-hidden rounded-lg bg-zinc-900 hover:bg-zinc-800"
              >
                <img
                  src={anime.image}
                  alt=""
                  loading="lazy"
                  className="h-24 w-16 flex-shrink-0 object-cover"
                />
                <div className="min-w-0 space-y-1.5 py-2 pr-3">
                  <p className="text-sm font-semibold leading-snug text-zinc-100 line-clamp-2 group-hover:text-orange-400">
                    {anime.title.english ?? anime.title.userPreferred}
                  </p>
                  <p className="flex flex-wrap items-center gap-x-3 text-xs text-zinc-400">
                    <span>{anime.type}</span>
                    <span className="capitalize">
                      {[anime.season?.toLowerCase(), anime.releaseDate]
                        .filter(Boolean)
                        .join(" ") || "Date to be announced"}
                    </span>
                    {anime.rating && (
                      <span className="inline-flex items-center gap-1">
                        <FaStar className="text-amber-400" />
                        {anime.rating}%
                      </span>
                    )}
                  </p>
                </div>
              </Link>
            </li>
          ))}
    </ul>
  </section>
);
