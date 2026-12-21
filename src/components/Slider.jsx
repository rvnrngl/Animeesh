import { FaPlay } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { AnimeHoverCard } from "./AnimeHoverCard";

export const Slider = ({ animeList, type }) => {
  return (
    <Swiper
      modules={[Navigation]}
      navigation
      slidesPerView="auto"
      slidesPerGroupAuto
      spaceBetween={16}
      style={{
        "--swiper-navigation-size": "16px",
        "--swiper-navigation-color": "#18181b",
        "--swiper-navigation-top-offset": "40%",
      }}
      className="slider w-full"
    >
      {animeList?.map((anime, index) => {
        // watch-list items store the id as animeID and the title as text
        const isWatchList = type === "watchList";
        const title = isWatchList
          ? anime.title
          : (anime.title?.english ?? anime.title?.userPreferred);
        const meta = isWatchList
          ? [`Episode ${anime.currentEpisodeNumber}`]
          : [anime.type, anime.releaseDate].filter(Boolean);

        const card = (
          <Link
            to={`/watch/${anime.animeID ?? anime.id}`}
            draggable={false}
            className="group block"
          >
            <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-zinc-800">
              <img
                src={anime.image}
                alt=""
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 hidden items-center justify-center bg-zinc-900/70 opacity-0 transition-opacity duration-200 group-hover:opacity-100 lg:flex">
                <FaPlay className="text-4xl text-orange-500" />
              </div>
              {type === "home" && (
                <span className="absolute left-2 top-2 rounded-md bg-zinc-950/80 px-2 py-0.5 text-sm font-bold text-orange-400">
                  {index + 1}
                </span>
              )}
            </div>
            <p className="mt-2 truncate text-sm font-semibold text-zinc-100 group-hover:text-orange-400">
              {title}
            </p>
            <p className="text-xs text-zinc-400">{meta.join(" • ")}</p>
          </Link>
        );

        return (
          <SwiperSlide key={index} className="!w-32 sm:!w-36 lg:!w-44">
            {/* the watch-list has no details to preview */}
            {isWatchList ? (
              card
            ) : (
              <AnimeHoverCard anime={anime}>{card}</AnimeHoverCard>
            )}
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
};
