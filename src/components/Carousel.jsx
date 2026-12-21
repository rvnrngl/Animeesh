import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import { fetchTopAnime } from "@/api/apiRequests";
import { AddToListButton } from "@/components/AddToListButton";
import { CarouselLoader } from "@/Loaders/CarouselLoader";
import { cn } from "@/lib/utils";
import { removeTags } from "@/utils/removeTags";

const titleOf = (anime) => anime.title.english ?? anime.title.userPreferred;

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

export const Carousel = () => {
  const [swiper, setSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { isPending, isError, data } = useQuery({
    queryKey: ["top-anime"],
    queryFn: async () => {
      const res = await fetchTopAnime(1, 5);
      return res.results;
    },
  });

  if (isPending) {
    return <CarouselLoader />;
  }

  if (isError) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-zinc-900 text-zinc-400">
        Could not load popular anime.
      </div>
    );
  }

  return (
    <Swiper
      modules={[Autoplay, EffectFade, Pagination]}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      loop
      onSwiper={setSwiper}
      onRealIndexChange={({ realIndex }) => setActiveIndex(realIndex)}
      autoplay={
        prefersReducedMotion
          ? false
          : {
              delay: 7000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }
      }
      pagination={{ clickable: true }}
      style={{
        "--swiper-pagination-color": "#fb923c",
        "--swiper-pagination-bullet-inactive-color": "#fff",
      }}
      className="h-full w-full lg:[&_.swiper-pagination]:hidden"
    >
      {data.map((anime) => (
        <SwiperSlide key={anime.id}>
          {({ isActive }) => <Slide anime={anime} isActive={isActive} />}
        </SwiperSlide>
      ))}
      {/* poster thumbnails, small screens get the dots instead */}
      <div
        slot="container-end"
        className="pointer-events-none absolute inset-x-0 bottom-20 z-10 mx-auto hidden max-w-[1348px] justify-end gap-3 px-6 lg:flex"
      >
        {data.map((anime, index) => (
          <button
            key={anime.id}
            type="button"
            onClick={() => swiper.slideToLoop(index)}
            aria-label={`Show ${titleOf(anime)}`}
            aria-current={index === activeIndex}
            className={cn(
              "pointer-events-auto h-24 w-[74px] overflow-hidden rounded-2xl border-2 border-transparent opacity-70 transition hover:opacity-100",
              index === activeIndex && "scale-105 border-amber-400 opacity-100",
            )}
          >
            <img
              src={anime.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
    </Swiper>
  );
};

const Slide = ({ anime, isActive }) => {
  const meta = [
    anime.type,
    anime.releaseDate,
    anime.totalEpisodes > 1 && `${anime.totalEpisodes} eps`,
  ].filter(Boolean);

  return (
    <div
      inert={isActive ? undefined : ""}
      className="relative h-full w-full bg-zinc-950"
    >
      {/* wide banner on large screens, poster on small ones */}
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet={anime.cover ?? anime.image}
        />
        <img
          src={anime.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-top md:object-center"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent md:via-zinc-950/20" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-zinc-950 via-zinc-950/60 to-transparent md:block" />

      <div className="relative mx-auto flex h-full max-w-[1348px] items-end px-4 pb-12 md:items-center md:pb-0 lg:px-6">
        <div className="max-w-xl">
          <h2 className="pb-1 text-3xl font-extrabold leading-tight tracking-tight text-white line-clamp-3 lg:text-5xl lg:leading-[1.15]">
            {titleOf(anime)}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-zinc-300">
            {anime.rating && (
              <li className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3.5 py-1.5 font-semibold text-white">
                <FaStar aria-label="Rating" />
                {(anime.rating / 10).toFixed(1)}
              </li>
            )}
            {meta.map((item) => (
              <li key={item} className="rounded-full bg-white/20 px-3.5 py-1.5">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 hidden max-w-lg text-sm leading-6 text-zinc-300 md:line-clamp-3">
            {removeTags(anime.description)}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={`/watch/${anime.id}`}
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200"
            >
              Watch now
            </Link>
            <AddToListButton anime={anime} />
          </div>
        </div>
      </div>
    </div>
  );
};
