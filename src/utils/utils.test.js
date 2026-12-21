// run with: node --test src
import test from "node:test";
import assert from "node:assert/strict";
import { mergeSuggestions } from "./mergeSuggestions.js";
import { parseGenres } from "./genres.js";

const anime = (id, english, romaji = english) => ({
  id,
  title: { english, romaji },
});

test("suggestions match word starts, skip duplicates and respect the limit", () => {
  const popular = [
    anime("1", "Naruto"),
    anime("2", "ONE PIECE"),
    anime("3", null, "Bananarama"),
  ];
  const ids = (...args) => mergeSuggestions(...args).map(({ id }) => id);

  assert.deepEqual(ids("nar", popular, []), ["1"]);
  assert.deepEqual(ids("one p", popular, []), ["2"]);
  assert.deepEqual(ids("nar", popular, [popular[0], anime("9", "Other")]), ["1", "9"]);
  assert.deepEqual(ids("nar", popular, [anime("9", "Other")], 1), ["1"]);
});

test("parseGenres survives bad URLs and drops unknown genres", () => {
  assert.deepEqual(parseGenres('["Drama","Action","Cars"]'), ["Action", "Drama"]);
  for (const bad of [null, "", "{", "null", "5"]) {
    assert.deepEqual(parseGenres(bad), []);
  }
});
