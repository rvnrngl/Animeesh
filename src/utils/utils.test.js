import { checkMessage } from "./checkMessage.js";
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
  assert.deepEqual(ids("nar", popular, [popular[0], anime("9", "Other")]), [
    "1",
    "9",
  ]);
  assert.deepEqual(ids("nar", popular, [anime("9", "Other")], 1), ["1"]);
});

test("parseGenres survives bad URLs and drops unknown genres", () => {
  assert.deepEqual(parseGenres('["Drama","Action","Cars"]'), [
    "Action",
    "Drama",
  ]);
  for (const bad of [null, "", "{", "null", "5"]) {
    assert.deepEqual(parseGenres(bad), []);
  }
});

test("checkMessage: the user server reports failures with status 200", () => {
  const data = { message: "Login Successfull!" };
  assert.equal(checkMessage(data, /success/i), data);
  const fails = (value, success, text) =>
    assert.throws(() => checkMessage(value, success), text);
  fails({ message: "Password is incorrect!" }, /success/i, /incorrect/);
  fails({ code: 11000 }, /success/i, /already taken/);
  fails({}, /success/i, /went wrong/);
  fails({ message: "Watchlist Limit Exceeded." }, /added|already/i, /Limit/);
});
