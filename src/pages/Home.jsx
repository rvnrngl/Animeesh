import { useQuery } from "@tanstack/react-query";
import { MdNavigateNext } from "react-icons/md";
import { Link } from "react-router-dom";

import { BrowseTabs } from "@/components/BrowseTabs";
import { Carousel } from "@/components/Carousel";
import { HomeSidebar } from "@/components/HomeSidebar";
import { Trending } from "@/components/Trending";
import { UserWatchListAll } from "@/components/UserWatchListAll";
import { getWatchlist } from "@/features/getWatchlist";

const SectionHeader = ({ title, to }) => (
  <div className="mb-4 flex items-center justify-between">
    <h2 className="text-lg font-bold text-zinc-100 lg:text-2xl">{title}</h2>
    <Link
      to={to}
      className="inline-flex items-center text-sm text-zinc-400 hover:text-orange-400"
    >
      View all
      <MdNavigateNext className="text-lg" />
    </Link>
  </div>
);

export const Home = () => {
  const userID = window.localStorage.getItem("userID");
  const { data } = useQuery({
    queryKey: ["watch-list", userID],
    queryFn: getWatchlist,
    enabled: Boolean(userID),
  });
  const watchList = userID ? data?.watchList : undefined;

  return (
    <div className="w-screen min-h-screen bg-zinc-950">
      <div className="h-[480px] w-full lg:h-[560px]">
        <Carousel />
      </div>
      <div className="mt-8 space-y-10 px-4 lg:px-6">
        <section>
          <SectionHeader title="Trending now" to="/trending/page/1" />
          <Trending />
        </section>
        {watchList?.length > 0 && (
          <section>
            <SectionHeader title="Your favourites" to="/user/watch-list" />
            <UserWatchListAll watchList={watchList} />
          </section>
        )}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_360px]">
          <BrowseTabs />
          <HomeSidebar />
        </div>
      </div>
    </div>
  );
};
