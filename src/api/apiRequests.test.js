// run with: node --test src
import test from "node:test";
import assert from "node:assert/strict";
import { mapAiring, mapAnime, mapAnimeDetail, mapSchedules } from "./apiRequests.js";

test("episode counts for airing, finished and unknown anime", () => {
  const airing = mapAnime({
    id: 1,
    status: "RELEASING",
    episodes: null,
    nextAiringEpisode: { episode: 8 },
  });
  assert.equal(airing.status, "Ongoing");
  assert.equal(airing.currentEpisode, 7);
  assert.equal(airing.totalEpisodes, 7);

  assert.equal(mapAnime({ id: 2, episodes: 12 }).currentEpisode, 12);
  assert.equal(mapAnime({ id: 3, episodes: null }).currentEpisode, undefined);
});

test("detail keeps only usable streaming links and recommendations", () => {
  const link = { type: "STREAMING", url: "https://a.test", isDisabled: false };
  const detail = mapAnimeDetail({
    id: 1,
    externalLinks: [
      link,
      { ...link, isDisabled: true },
      { ...link, type: "SOCIAL" },
      { ...link, url: "javascript:alert(1)" },
    ],
    recommendations: {
      nodes: [{ mediaRecommendation: null }, { mediaRecommendation: { id: 5 } }],
    },
  });
  assert.deepEqual(detail.streamingLinks, [link]);
  assert.equal(detail.playlistId, undefined);
  assert.deepEqual(detail.recommendations.map((anime) => anime.id), ["5"]);
});

test("playlistId comes only from YouTube playlist links", () => {
  const playlistId = (...urls) =>
    mapAnimeDetail({
      id: 1,
      externalLinks: urls.map((url) => ({ type: "STREAMING", url })),
    }).playlistId;

  assert.equal(
    playlistId(
      "https://www.youtube.com/watch?v=abc",
      "https://youtube.com/playlist?list=PL_a-1&si=x"
    ),
    "PL_a-1"
  );
  assert.equal(playlistId("https://www.youtube.com/watch?v=a&list=PL2"), "PL2");
  assert.equal(playlistId("https://evil.test/youtube.com/?list=PL3"), undefined);
});

test("newest episodes keep the latest episode per anime and drop adult ones", () => {
  const aired = (id, episode, isAdult = false) => ({
    episode,
    media: { id, isAdult },
  });
  const result = mapSchedules([aired(1, 5), aired(2, 1, true), aired(1, 4)]);
  assert.deepEqual(
    result.map(({ id, currentEpisode }) => [id, currentEpisode]),
    [["1", 5]]
  );
});

test("mapAiring drops adult shows, keeps double episodes and sorts by time", () => {
  const media = { id: 1, nextAiringEpisode: { episode: 3, airingAt: 500 } };
  const result = mapAiring([
    { episode: 2, airingAt: 300, media },
    { episode: 1, airingAt: 100, media },
    { episode: 9, airingAt: 200, media: { id: 2, isAdult: true } },
  ]);
  assert.deepEqual(result.map((a) => [a.id, a.episode]), [["1", 1], ["1", 2]]);
  assert.deepEqual(result[0].nextEpisode, { episode: 3, airingAt: 500 });
});
