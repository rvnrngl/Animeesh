import { useQuery } from "@tanstack/react-query";

import { fetchTrending } from "@/api/apiRequests";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "./Slider";

export const Trending = () => {
  const { isPending, isError, data } = useQuery({
    queryKey: ["trending"],
    queryFn: fetchTrending,
  });

  if (isPending) {
    return (
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 12 }, (_, index) => (
          <Skeleton
            key={index}
            className="aspect-[2/3] w-32 flex-shrink-0 bg-zinc-800 sm:w-36 lg:w-44"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return <p className="text-zinc-400">Could not load trending anime.</p>;
  }

  return <Slider animeList={data.results} type="home" />;
};
