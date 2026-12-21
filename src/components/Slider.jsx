import React from "react";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

export const Slider = ({ animeList, type }) => {
  return (
    <>
      <div className="w-full">
        <Swiper
          slidesPerView={2}
          spaceBetween={10}
          breakpoints={{
            641: {
              slidesPerView: 3,
            },
            769: {
              slidesPerView: 4,
            },
            1025: {
              slidesPerView: 5,
            },
            1281: {
              slidesPerView: 6,
            },
          }}
          className="mySwiper"
        >
          {animeList?.map((anime, index) => {
            // watch-list items store the id as animeID and the title as text
            const title =
              type === "watchList"
                ? anime.title
                : anime.title?.english ?? anime.title?.userPreferred;
            return (
              <SwiperSlide
                key={index}
                className="h-[180px] xs:h-[240px] lg:h-[260px] xl:h-[300px] rounded-md cursor-pointer"
              >
                <Link
                  to={`/watch/${anime.animeID ?? anime.id}`}
                  draggable={false}
                  className="block h-full relative rounded-md overflow-hidden"
                  style={{
                    backgroundImage: `url("${anime.image}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                  }}
                >
                  {/* badge */}
                  <div
                    className="lg:hidden absolute left-0 top-0 w-[30px] h-[30px] bg-orange-500 
                  flex justify-center items-center rounded-br-md text-xs lg:text-lg font-semibold"
                  >
                    {index < 9 ? <p>0{index + 1}</p> : <p>{index + 1}</p>}
                  </div>
                  <div
                    className="hidden lg:flex flex-col gap-2 absolute left-0 top-0 w-[35px] h-full font-bold text-sm 
                  justify-between items-center bg-gradient-to-b from-zinc-500/90 to-zinc-900/90 text-gray-200 pb-2"
                  >
                    {index < 9 ? (
                      <p className="text-2xl">0{index + 1}</p>
                    ) : (
                      <p className="text-2xl">{index + 1}</p>
                    )}
                    <p
                      className="h-full w-full -rotate-180 [writing-mode:vertical-lr] text-left pl-2
                      bg-gradient-to-t from-orange-100 to-orange-500/90 bg-clip-text text-transparent uppercase"
                    >
                      <span className="h-full line-clamp-1">{title}</span>
                    </p>
                  </div>
                  {/* title on small screens */}
                  <div className="lg:hidden absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 to-transparent p-2 pt-8">
                    <p className="text-sm font-semibold text-zinc-100 line-clamp-2">
                      {title}
                    </p>
                  </div>
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </>
  );
};
