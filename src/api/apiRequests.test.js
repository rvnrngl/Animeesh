// run with: node --test src/api/apiRequests.test.js
import test from "node:test";
import assert from "node:assert/strict";
import { mapAnime, mapAnimeDetail } from "./apiRequests.js";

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
  assert.deepEqual(detail.recommendations.map((anime) => anime.id), ["5"]);
});
