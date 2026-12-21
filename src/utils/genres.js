// AniList's genres, without the adult one
export const GENRES = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Ecchi",
  "Fantasy",
  "Horror",
  "Mahou Shoujo",
  "Mecha",
  "Music",
  "Mystery",
  "Psychological",
  "Romance",
  "Sci-Fi",
  "Slice of Life",
  "Sports",
  "Supernatural",
  "Thriller",
];

// the filter comes from the URL, so it can be missing or malformed
export const parseGenres = (filter) => {
  try {
    const genres = JSON.parse(filter);
    return GENRES.filter((genre) => genres.includes(genre));
  } catch {
    return [];
  }
};
