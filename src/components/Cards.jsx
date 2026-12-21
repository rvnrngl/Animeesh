import { FaPlay } from "react-icons/fa";
import { Link } from "react-router-dom";
import { AnimeHoverCard } from "./AnimeHoverCard";

export const Cards = ({ animeList, isRecent }) => {
  return (
    <>
      {animeList.map((anime, index) => {
        return (
          <AnimeHoverCard key={index} anime={anime}>
            <Link
              to={`/watch/${anime.id}`}
              className="flex flex-col items-center text-sm lg:text-base rounded-sm overflow-hidden group"
            >
              <div className="aspect-[2/3] w-full rounded-sm bg-zinc-800 overflow-hidden relative">
                <img
                  src={anime.image}
                  alt=""
                  className="h-full w-full object-cover object-center group-hover:scale-105 ease-in-out duration-300"
                />
                {/* hover */}
                <div
                  className="hidden bg-transparent group-hover:bg-zinc-900/70 absolute top-0 left-0 w-full h-full 
                    lg:flex justify-center items-center transition-all duration-200"
                >
                  <FaPlay
                    className=" text-transparent group-hover:text-orange-500 text-3xl lg:text-4xl group-hover:block 
                transition-all duration-200"
                  />
                </div>
              </div>
              <div className="w-full text-left dark:text-gray-300 py-2 flex flex-col group-hover:brightness-75">
                <span className="dark:text-white text-sm font-semibold line-clamp-1">
                  {anime.title?.english === null
                    ? anime.title?.userPreferred
                    : anime.title?.english}
                </span>
                <div className=" flex gap-2 text-[10px] md:text-xs text-gray-500 dark:text-gray-400">
                  <span>{anime.type}</span>
                  <span>•</span>
                  {isRecent ? (
                    <span>
                      {!isNaN(anime.currentEpisode)
                        ? `Episode: ${anime.currentEpisode}`
                        : "Not Available"}
                    </span>
                  ) : (
                    <span>
                      {anime.status === "Completed" ||
                      anime.status === "Ongoing"
                        ? `EPS: ${anime.totalEpisodes ?? "?"}`
                        : anime.status}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </AnimeHoverCard>
        );
      })}
    </>
  );
};
