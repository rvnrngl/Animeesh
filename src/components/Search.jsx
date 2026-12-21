import { useQuery } from "@tanstack/react-query";
import { useEffect, useId, useState } from "react";
import { ImSearch } from "react-icons/im";
import { useNavigate } from "react-router-dom";

import { fetchPopularTitles, fetchSuggestions } from "@/api/apiRequests";
import { cn } from "@/lib/utils";
import { mergeSuggestions } from "@/utils/mergeSuggestions";

const SEE_ALL = "all";

export const Search = ({ autoFocus = false }) => {
  const navigate = useNavigate();
  const listId = useId();
  const [input, setInput] = useState("");
  const [debounced, setDebounced] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(null); // highlighted option: anime id or SEE_ALL
  const query = input.trim();

  // AniList allows about 30 requests per minute, so wait for a typing pause
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query), 400);
    return () => clearTimeout(timer);
  }, [query]);

  const { data: popular = [] } = useQuery({
    queryKey: ["popular-titles"],
    queryFn: fetchPopularTitles,
    enabled: isOpen,
    staleTime: Infinity,
    gcTime: Infinity,
  });
  const { data: results = [], isFetching } = useQuery({
    queryKey: ["suggestions", debounced],
    queryFn: () => fetchSuggestions(debounced),
    enabled: isOpen && debounced.length >= 3,
    staleTime: Infinity,
  });

  const isCurrent = debounced === query;
  const showList = isOpen && query.length >= 2;
  const suggestions = showList
    ? mergeSuggestions(query, popular, isCurrent ? results : [])
    : [];
  const options = [...suggestions.map((anime) => anime.id), SEE_ALL];
  const optionId = (key) => `${listId}-${key}`;

  const close = () => {
    setIsOpen(false);
    setActive(null);
  };

  const choose = (key) => {
    if (!query) return;
    close();
    if (key && key !== SEE_ALL) {
      setInput("");
      navigate(`/watch/${key}`);
    } else {
      navigate(`/search?keyword=${encodeURIComponent(query)}&page=1`);
    }
  };

  const handleKeyDown = (event) => {
    // Enter and arrows belong to the input method while composing Japanese text
    if (event.nativeEvent.isComposing) return;

    if (event.key === "Escape") {
      close();
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(active);
    } else if (
      showList &&
      (event.key === "ArrowDown" || event.key === "ArrowUp")
    ) {
      event.preventDefault();
      const index = options.indexOf(active);
      const next =
        event.key === "ArrowDown"
          ? (index + 1) % options.length
          : (index <= 0 ? options.length : index) - 1;
      setActive(options[next]);
    }
  };

  const optionProps = (key) => ({
    id: optionId(key),
    role: "option",
    "aria-selected": active === key,
    onMouseEnter: () => setActive(key),
    onMouseDown: (event) => event.preventDefault(), // keep focus in the input
    onClick: () => choose(key),
  });

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        choose();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      className="relative w-full"
    >
      <div className="flex items-center gap-2 rounded-lg border border-transparent bg-zinc-800 px-4 py-2 text-zinc-200 focus-within:border-orange-400">
        <input
          autoFocus={autoFocus}
          type="text"
          role="combobox"
          aria-label="Search anime"
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls={listId}
          aria-activedescendant={
            showList && options.includes(active) ? optionId(active) : undefined
          }
          autoComplete="off"
          value={input}
          placeholder="Search anime..."
          className="w-full bg-transparent text-base outline-none"
          onChange={(event) => {
            setInput(event.target.value);
            setActive(null);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
        />
        <button type="submit" aria-label="Search">
          <ImSearch className="text-base" />
        </button>
      </div>
      {showList && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Suggestions"
          className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-200 shadow-xl"
        >
          {suggestions.map((anime) => (
            <li
              key={anime.id}
              {...optionProps(anime.id)}
              className={cn(
                "flex cursor-pointer items-center gap-3 px-3 py-2",
                active === anime.id && "bg-zinc-700"
              )}
            >
              <img
                src={anime.image}
                alt=""
                className="h-12 w-9 flex-shrink-0 rounded object-cover"
              />
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">
                  {anime.title.english ?? anime.title.userPreferred}
                </span>
                <span className="block text-xs text-zinc-400">
                  {[anime.type, anime.releaseDate].filter(Boolean).join(" • ")}
                </span>
              </span>
            </li>
          ))}
          <li
            {...optionProps(SEE_ALL)}
            className={cn(
              "cursor-pointer truncate border-t border-zinc-700 px-3 py-2.5 text-sm text-orange-400",
              active === SEE_ALL && "bg-zinc-700"
            )}
          >
            {query.length >= 3 && (!isCurrent || isFetching)
              ? "Searching..."
              : `See all results for "${query}"`}
          </li>
        </ul>
      )}
    </form>
  );
};
