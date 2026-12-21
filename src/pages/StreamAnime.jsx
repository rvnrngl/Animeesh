import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchAnimeDetail } from "@/api/apiRequests";
import { useParams } from "react-router-dom";
import { AnimeDetail } from "@/components/AnimeDetail";
import { Recommendation } from "@/components/Recommendation";
import { StreamingLinks } from "@/components/StreamingLinks";
import { VideoPlayer } from "@/components/VideoPlayer";
import { StreamAnimeLoader } from "@/Loaders/StreamAnimeLoader";
import { NotFound } from "@/components/NotFound";

export const StreamAnime = () => {
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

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
    <div className="w-screen min-h-screen bg-zinc-950 px-3 py-3 md:p-5 lg:px-10 xl:px-20 space-y-8">
      <div className="grid lg:grid-cols-3 items-start gap-6">
        <div className="lg:col-span-2 space-y-6">
          <VideoPlayer
            key={`player-${data.id}`}
            playlistId={data.playlistId}
            trailer={data.trailer}
            title={data.title.userPreferred}
          />
          <AnimeDetail key={`detail-${data.id}`} details={data} />
        </div>
        <StreamingLinks links={data.streamingLinks} />
      </div>
      {data.recommendations.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg lg:text-2xl font-semibold text-zinc-200">
            You may also like
          </h2>
          <Recommendation recommendations={data.recommendations} />
        </section>
      )}
    </div>
  );
};
