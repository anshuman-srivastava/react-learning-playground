import { strict as assert } from "node:assert";
import { test } from "node:test";
import { filterTopics } from "../src/filterTopics.mjs";

const topics = ["JSX", "Components", "State", "Events"];

test("filters topics case-insensitively and ignores surrounding whitespace", () => {
  assert.deepEqual(filterTopics(topics, "  STA  "), ["State"]);
});

test("returns every topic for an empty query and none for a non-match", () => {
  assert.deepEqual(filterTopics(topics, "  "), topics);
  assert.deepEqual(filterTopics(topics, "missing"), []);
});
