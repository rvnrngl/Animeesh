import { useState } from "react";
import { FaHeart, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

import { AddToListButton } from "@/components/AddToListButton";
import { cn } from "@/lib/utils";
import { removeTags } from "@/utils/removeTags";
import { timeUntil } from "@/utils/timeUntil";

const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

export const AnimeDetail = ({ details }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const title = details.title.english ?? details.title.userPreferred;
  const description = removeTags(details.description);
  const next = details.nextEpisode;
  const nextIn = next && timeUntil(next.airingAt);

  const facts = [
    ["Type", details.type],
    ["Episodes", details.totalEpisodes],
    ["Latest episode", details.status === "Ongoing" && details.currentEpisode],
    ["Next episode", nextIn && `Ep ${next.episode} in ${nextIn}`],
    ["Duration", details.duration && `${details.duration} min`],
    ["Season", details.season?.toLowerCase()],
    ["Year", details.releaseDate],
    [
      "Country",
      details.countryOfOrigin && countryNames.of(details.countryOfOrigin),
    ],
    ["Studio", details.studios.join(", ")],
  ].filter(([, value]) => value);

  return (
    <section className="flex items-start gap-4 lg:gap-6">
      <img
        src={details.image}
        alt=""
        className="w-24 sm:w-36 lg:w-44 flex-shrink-0 rounded-md"
      />
      <div className="flex-grow min-w-0 space-y-3 text-zinc-300">
        <div>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-zinc-100">
            {title}
          </h1>
          <p className="text-xs lg:text-sm text-zinc-400 line-clamp-1">
            {details.synonyms.join(", ")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="rounded bg-zinc-800 px-2 py-0.5 font-semibold">
            {details.status}
          </span>
          {details.isAdult && (
            <span className="rounded bg-rose-500 px-2 py-0.5 font-semibold text-zinc-950">
              18+
            </span>
          )}
          {details.rating && (
            <span className="inline-flex items-center gap-1" title="Score">
              <FaStar className="text-amber-400" />
              {details.rating}%
            </span>
          )}
          <span className="inline-flex items-center gap-1" title="Popularity">
            <FaHeart className="text-rose-400" />
            {details.popularity?.toLocaleString()}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <AddToListButton anime={details} />
        </div>
        <ul className="flex flex-wrap gap-2">
          {details.genres.map((genre) => (
            <li key={genre}>
              <Link
                to={`/genres?filter=${encodeURIComponent(
                  JSON.stringify([genre]),
                )}&page=1`}
                className="block rounded-full border border-zinc-700 px-3 py-1 text-xs hover:border-orange-400 hover:text-orange-400"
              >
                {genre}
              </Link>
            </li>
          ))}
        </ul>
        {description && (
          <div className="text-sm lg:text-base">
            <p
              className={cn(
                "whitespace-pre-line",
                !isExpanded && "line-clamp-4",
              )}
            >
              {description}
            </p>
            {description.length > 250 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                aria-expanded={isExpanded}
                className="mt-1 text-sm font-semibold text-orange-400 hover:underline"
              >
                {isExpanded ? "Show less" : "Show more"}
              </button>
            )}
          </div>
        )}
        <dl className="grid grid-cols-2 xl:grid-cols-4 gap-3 text-sm">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-zinc-400">{label}</dt>
              <dd className="first-letter:uppercase">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
