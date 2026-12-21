import { fetchList, fetchRecent } from "./apiRequests";

// every list the site can show, keyed by its URL: /<key>/page/1
export const ANIME_LISTS = {
  recent: {
    title: "Newest episodes",
    fetch: (page) => fetchRecent(page),
  },
  trending: {
    title: "Trending now",
    fetch: (page) => fetchList(page, { sort: ["TRENDING_DESC"] }),
  },
  popular: {
    title: "Popular this year",
    fetch: (page) =>
      fetchList(page, {
        sort: ["POPULARITY_DESC"],
        year: `${new Date().getFullYear()}%`,
      }),
  },
  "top-rated": {
    title: "Top rated",
    fetch: (page) => fetchList(page, { sort: ["SCORE_DESC"] }),
  },
  airing: {
    title: "Top airing",
    fetch: (page) =>
      fetchList(page, { sort: ["POPULARITY_DESC"], status: "RELEASING" }),
  },
  upcoming: {
    title: "Upcoming",
    fetch: (page) =>
      fetchList(page, {
        sort: ["POPULARITY_DESC"],
        status: "NOT_YET_RELEASED",
      }),
  },
};
