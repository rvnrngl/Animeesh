import { cn } from "@/lib/utils";
import { GENRES } from "@/utils/genres";

export const GenreFilter = ({ selected, onChange }) => {
  const toggle = (genre) =>
    onChange(
      GENRES.filter((item) =>
        item === genre ? !selected.includes(item) : selected.includes(item)
      )
    );

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Genres">
      {GENRES.map((genre) => {
        const isSelected = selected.includes(genre);
        return (
          <button
            key={genre}
            onClick={() => toggle(genre)}
            aria-pressed={isSelected}
            className={cn(
              "rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs lg:px-4 lg:text-sm text-zinc-300 hover:border-orange-400",
              isSelected &&
                "border-orange-400 bg-orange-400 font-semibold text-zinc-900"
            )}
          >
            {genre}
          </button>
        );
      })}
      {selected.length > 0 && (
        <button
          onClick={() => onChange([])}
          className="px-3 py-1.5 text-xs lg:text-sm font-semibold text-orange-400 hover:underline"
        >
          Clear all
        </button>
      )}
    </div>
  );
};
