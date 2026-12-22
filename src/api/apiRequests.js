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
  duration
  nextAiringEpisode { episode airingAt }
  format
  season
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

const RECENT_QUERY = `query ($page: Int, $perPage: Int, $now: Int) {
  Page(page: $page, perPage: $perPage) {
    pageInfo { currentPage hasNextPage }
    airingSchedules(airingAt_lesser: $now, sort: TIME_DESC) {
      episode
      media { ${MEDIA_FIELDS} isAdult }
    }
  }
}`;

const SCHEDULE_QUERY = `query ($page: Int, $start: Int, $end: Int) {
  Page(page: $page, perPage: 50) {
    pageInfo { hasNextPage }
    airingSchedules(airingAt_greater: $start, airingAt_lesser: $end, sort: TIME) {
      episode
      airingAt
      media { ${MEDIA_FIELDS} isAdult }
    }
  }
}`;

const sidebarList = (status) => `Page(perPage: 5) {
  media(type: ANIME, isAdult: false, status: ${status}, sort: POPULARITY_DESC) { ${MEDIA_FIELDS} }
}`;

const SIDEBAR_QUERY = `query {
  airing: ${sidebarList("RELEASING")}
  upcoming: ${sidebarList("NOT_YET_RELEASED")}
}`;

const DETAIL_QUERY = `query ($id: Int) {
  Media(id: $id, type: ANIME) {
    ${MEDIA_FIELDS}
    synonyms
    isAdult
    countryOfOrigin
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
    duration: media.duration,
    type: media.format,
    season: media.season,
    releaseDate: media.seasonYear,
    nextEpisode: media.nextAiringEpisode ?? undefined, // { episode, airingAt (unix seconds) }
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
      /^https?:\/\//i.test(link.url),
  );

  return {
    ...mapAnime(media),
    synonyms: media.synonyms ?? [],
    isAdult: media.isAdult,
    countryOfOrigin: media.countryOfOrigin,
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

// a few popular matches for the search box
export const fetchSuggestions = async (search) => {
  const { results } = await fetchPage({
    search,
    page: 1,
    perPage: 6,
    sort: ["POPULARITY_DESC"],
  });
  return results;
};

// the 100 most popular anime, matched locally by the search box
export const fetchPopularTitles = async () => {
  const pages = await Promise.all([fetchTopAnime(1, 50), fetchTopAnime(2, 50)]);
  return pages.flatMap((page) => page.results);
};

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
  season,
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

// one page of a list, see animeLists.js
export const fetchList = (page, filters) =>
  fetchPage({ page, perPage: 30, ...filters });

// the latest aired episodes, one card per anime
export const mapSchedules = (schedules) => {
  const byId = new Map();
  for (const { episode, media } of schedules) {
    if (!media.isAdult && !byId.has(media.id)) {
      byId.set(media.id, { ...mapAnime(media), currentEpisode: episode });
    }
  }
  return [...byId.values()];
};

export const fetchRecent = async (page) => {
  const now = Math.floor(Date.now() / 1000);
  const { Page } = await request(RECENT_QUERY, { page, perPage: 30, now });
  return { ...Page.pageInfo, results: mapSchedules(Page.airingSchedules) };
};

// every episode airing in a time range; one show can air twice, so no dedupe
export const mapAiring = (schedules) =>
  schedules
    .filter(({ media }) => !media.isAdult)
    .map(({ episode, airingAt, media }) => ({ ...mapAnime(media), episode, airingAt }))
    .sort((a, b) => a.airingAt - b.airingAt);

// start/end in unix seconds
export const fetchSchedule = async (start, end) => {
  const schedules = [];
  for (let page = 1; ; page++) {
    const { Page } = await request(SCHEDULE_QUERY, { page, start, end });
    schedules.push(...Page.airingSchedules);
    if (!Page.pageInfo.hasNextPage) return mapAiring(schedules);
  }
};

// both home page side cards in one request, to save on the rate limit
export const fetchSidebarLists = async () => {
  const { airing, upcoming } = await request(SIDEBAR_QUERY);
  return {
    airing: airing.media.map(mapAnime),
    upcoming: upcoming.media.map(mapAnime),
  };
};

// a random pick from the 2000 most popular anime
export const fetchRandomId = async () => {
  const { results } = await fetchTopAnime(Math.ceil(Math.random() * 2000), 1);
  return results[0].id;
};

// fetch trending anime
export const fetchTrending = () =>
  fetchPage({
    page: 1,
    perPage: 20,
    sort: ["TRENDING_DESC", "POPULARITY_DESC"],
  });

// fetch most popular anime of all time
export const fetchTopAnime = (page, perPage) =>
  fetchPage({ page, perPage, sort: ["POPULARITY_DESC"] });

// fetch a single anime with its trailer, streaming links and recommendations
export const fetchAnimeDetail = async (id) => {
  const { Media } = await request(DETAIL_QUERY, { id: Number(id) });
  return mapAnimeDetail(Media);
};
