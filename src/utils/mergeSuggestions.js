// AniList only matches whole words ("nar" does not find Naruto), so popular anime
// with a word starting with the query go first, followed by AniList's own results.
export const mergeSuggestions = (query, popular, results, limit = 6) => {
  const term = ` ${query.toLowerCase()}`;
  const matches = popular.filter(({ title }) =>
    [title.english, title.romaji].some((name) =>
      ` ${name ?? ""}`.toLowerCase().includes(term)
    )
  );
  const byId = new Map([...matches, ...results].map((anime) => [anime.id, anime]));
  return [...byId.values()].slice(0, limit);
};
