// All anime data comes from the public AniList GraphQL API.
// Relative import with extension (not "@/") so `node --test` can load this file.
import { apiService } from "../services/apiService.js";

const MEDIA_FIELDS = `
  id
  title { romaji english native userPreferred }
  status(version: 2)
  coverImage { extraLarge large }
  bannerImage
  description
  popularity
  averageScore
  genres
  episodes
  nextAiringEpisode { episode }
  format
  seasonYear
`;

const PAGE_QUERY = `query (
  $page: Int, $perPage: Int, $type: MediaType = ANIME, $search: String, $format: [MediaFormat],
  $sort: [MediaSort], $genres: [String], $id: Int, $year: String, $status: MediaStatus, $season: MediaSeason
) {
  Page(page: $page, perPage: $perPage) {
    pageInfo { currentPage hasNextPage }
    media(
      isAdult: false, type: $type, search: $search, format_in: $format, sort: $sort, genre_in: $genres,
      id: $id, startDate_like: $year, status: $status, season: $season
    ) { ${MEDIA_FIELDS} }
  }
}`;

const DETAIL_QUERY = `query ($id: Int) {
  Media(id: $id, type: ANIME) {
    ${MEDIA_FIELDS}
    synonyms
    isAdult
    countryOfOrigin
    season
    duration
    studios(isMain: true) { nodes { name } }
    trailer { id site }
    externalLinks { id url site type language notes icon color isDisabled }
    recommendations(sort: RATING_DESC) { nodes { mediaRecommendation { ${MEDIA_FIELDS} } } }
  }
}`;

const STATUS = {
  RELEASING: "Ongoing",
  FINISHED: "Completed",
  NOT_YET_RELEASED: "Not yet aired",
  CANCELLED: "Cancelled",
  HIATUS: "Hiatus",
};

// AniList media -> the shape the components use
export const mapAnime = (media) => {
  const airedEpisodes = media.nextAiringEpisode
    ? media.nextAiringEpisode.episode - 1
    : undefined;

  return {
    id: String(media.id),
    title: media.title,
    status: STATUS[media.status] ?? "Unknown",
    image: media.coverImage?.extraLarge ?? media.coverImage?.large,
    cover: media.bannerImage,
    description: media.description,
    popularity: media.popularity,
    rating: media.averageScore,
    genres: media.genres ?? [],
    totalEpisodes: media.episodes ?? airedEpisodes,
    currentEpisode: airedEpisodes ?? media.episodes ?? undefined,
    type: media.format,
    releaseDate: media.seasonYear,
  };
};

const YOUTUBE_PLAYLIST =
  /^https?:\/\/(?:www\.|m\.)?youtube\.com\/.*[?&]list=([\w-]+)/i;

export const mapAnimeDetail = (media) => {
  // links are community-edited: only keep real web URLs
  const streamingLinks = (media.externalLinks ?? []).filter(
    (link) =>
      link.type === "STREAMING" &&
      !link.isDisabled &&
      /^https?:\/\//i.test(link.url)
  );

  return {
    ...mapAnime(media),
    synonyms: media.synonyms ?? [],
    isAdult: media.isAdult,
    countryOfOrigin: media.countryOfOrigin,
    season: media.season,
    duration: media.duration,
    studios: media.studios?.nodes.map((studio) => studio.name) ?? [],
    trailer: media.trailer,
    streamingLinks,
    // official YouTube playlist, playable inside the app
    playlistId: streamingLinks
      .map((link) => link.url.match(YOUTUBE_PLAYLIST)?.[1])
      .find(Boolean),
    recommendations: (media.recommendations?.nodes ?? [])
      .filter((node) => node.mediaRecommendation)
      .map((node) => mapAnime(node.mediaRecommendation)),
  };
};

const request = async (query, variables) => {
  const { data } = await apiService.post("", { query, variables });
  return data.data;
};

const fetchPage = async (variables) => {
  const { Page } = await request(PAGE_QUERY, variables);
  return { ...Page.pageInfo, results: Page.media.map(mapAnime) };
};

// fetching anime using normal search method
export const fetchSearch = (search, page, perPage) =>
  fetchPage({ search, page, perPage });

// fetching anime using advanced search method
export const fetchAdvancedSearch = (
  search,
  type,
  page,
  perPage,
  format,
  sort,
  genres,
  id,
  year,
  status,
  season
) =>
  fetchPage({
    search,
    type,
    page,
    perPage,
    format,
    sort,
    genres,
    id,
    year: year ? `${year}%` : undefined,
    status,
    season,
  });

// fetch recently updated anime that are still airing
export const fetchRecent = (page, perPage) =>
  fetchPage({ page, perPage, sort: ["UPDATED_AT_DESC"], status: "RELEASING" });

// fetch trending anime
export const fetchTrending = () =>
  fetchPage({ page: 1, perPage: 10, sort: ["TRENDING_DESC", "POPULARITY_DESC"] });

// fetch most popular anime of all time
export const fetchTopAnime = (page, perPage) =>
  fetchPage({ page, perPage, sort: ["POPULARITY_DESC"] });

// fetch a single anime with its trailer, streaming links and recommendations
export const fetchAnimeDetail = async (id) => {
  const { Media } = await request(DETAIL_QUERY, { id: Number(id) });
  return mapAnimeDetail(Media);
};
