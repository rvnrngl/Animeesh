import { useState } from "react";

import { cn } from "@/lib/utils";
import { Text } from "./Typography/Text";

const EMBED_URL = {
  youtube: "https://www.youtube-nocookie.com/embed/",
  dailymotion: "https://www.dailymotion.com/embed/video/",
};

// plays the official YouTube playlist when there is one, otherwise the trailer
export const VideoPlayer = ({ playlistId, trailer, title }) => {
  const trailerBase = EMBED_URL[trailer?.site];
  const sources = [
    playlistId && {
      label: "Episodes",
      src: `${EMBED_URL.youtube}videoseries?list=${playlistId}`,
    },
    trailerBase && {
      label: "Trailer",
      src: trailerBase + encodeURIComponent(trailer.id),
    },
  ].filter(Boolean);
  const [selected, setSelected] = useState(0);
  const current = sources[selected];

  if (!current) {
    return (
      <div className="aspect-video rounded-md bg-zinc-900 flex items-center justify-center">
        <Text>No video available.</Text>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <iframe
        key={current.src}
        src={current.src}
        title={`${title} ${current.label}`}
        className="w-full aspect-video rounded-md bg-zinc-900"
        allow="encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex gap-2">
          {sources.map((source, index) => (
            <button
              key={source.label}
              onClick={() => setSelected(index)}
              aria-pressed={index === selected}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-semibold bg-zinc-800 text-zinc-300 hover:bg-zinc-700",
                index === selected &&
                  "bg-orange-400 text-zinc-900 hover:bg-orange-400"
              )}
            >
              {source.label}
            </button>
          ))}
        </div>
        {current.label === "Episodes" && (
          <p className="text-xs lg:text-sm text-zinc-400">
            Not playing? It may be age or region restricted.{" "}
            <a
              href={`https://www.youtube.com/playlist?list=${playlistId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 underline"
            >
              Open on YouTube
            </a>
          </p>
        )}
      </div>
    </div>
  );
};
