import { FaHeart, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { removeTags } from "@/utils/removeTags";

// wraps a card link and shows a preview of the anime on hover
export const AnimeHoverCard = ({ anime, children }) => {
  const meta = [
    anime.type,
    anime.releaseDate,
    anime.totalEpisodes > 1 && `${anime.totalEpisodes} episodes`,
    anime.duration && `${anime.duration} min`,
  ].filter(Boolean);

  return (
    <HoverCard openDelay={500} closeDelay={100}>
      <HoverCardTrigger asChild>{children}</HoverCardTrigger>
      <HoverCardContent
        side="right"
        align="start"
        sideOffset={8}
        collisionPadding={{ top: 72, bottom: 8, left: 8, right: 8 }}
        className="w-80 space-y-3 border-zinc-700 bg-zinc-900 text-zinc-200"
      >
        <div>
          <p className="font-semibold leading-snug text-orange-400 line-clamp-2">
            {anime.title.english ?? anime.title.userPreferred}
          </p>
          <p className="truncate text-xs text-zinc-400">{anime.title.romaji}</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          {anime.rating && (
            <span className="inline-flex items-center gap-1">
              <FaStar className="text-amber-400" />
              {anime.rating}%
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <FaHeart className="text-rose-400" />
            {anime.popularity?.toLocaleString()}
          </span>
          <span className="ml-auto rounded bg-zinc-800 px-2 py-0.5 text-xs font-semibold">
            {anime.status}
          </span>
        </div>
        <p className="text-xs text-zinc-400">{meta.join(" • ")}</p>
        {anime.description && (
          <p className="text-sm text-zinc-300 line-clamp-4">
            {removeTags(anime.description)}
          </p>
        )}
        {anime.genres.length > 0 && (
          <p className="text-xs text-zinc-400">{anime.genres.join(", ")}</p>
        )}
        <Link
          to={`/watch/${anime.id}`}
          className="block rounded-full bg-orange-400 py-2 text-center text-sm font-semibold text-zinc-900 hover:bg-orange-300"
        >
          View details
        </Link>
      </HoverCardContent>
    </HoverCard>
  );
};
