import { useQuery } from "@tanstack/react-query";
import { fetchAnimeDetail } from "@/api/apiRequests";
import { useParams } from "react-router-dom";
import { AnimeDetail } from "@/components/AnimeDetail";
import { Recommendation } from "@/components/Recommendation";
import { StreamingLinks } from "@/components/StreamingLinks";
import { Trailer } from "@/components/Trailer";
import { StreamAnimeLoader } from "@/Loaders/StreamAnimeLoader";
import { NotFound } from "@/components/NotFound";

export const StreamAnime = () => {
  const { id } = useParams();

  const { isPending, isError, data } = useQuery({
    queryKey: ["anime-detail", id],
    queryFn: () => fetchAnimeDetail(id),
  });

  if (isPending) {
    return <StreamAnimeLoader />;
  }

  if (isError) {
    return <NotFound />;
  }

  return (
    <>
      <div className="w-screen min-h-screen dark:bg-zinc-950 space-y-2">
        <section className="w-full grid grid-cols-6 p-2 md:p-5 lg:px-24 xl:px-32 gap-2 lg:gap-x-5">
          <div className="col-span-full lg:col-span-4">
            <Trailer trailer={data.trailer} title={data.title.userPreferred} />
          </div>
          <div className="col-span-full lg:col-span-2">
            <StreamingLinks links={data.streamingLinks} />
          </div>
        </section>
        <AnimeDetail details={data} />
        {data.recommendations.length > 0 && (
          <div className="px-5">
            <Recommendation recommendations={data.recommendations} />
          </div>
        )}
      </div>
    </>
  );
};
