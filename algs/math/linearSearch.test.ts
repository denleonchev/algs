import assert from "node:assert";
import { test } from "node:test";
import { linearSearch } from "./linearSearch.ts";

test("linear search", () => {
  assert.equal(linearSearch([0, 1, 2, 3], 12), -1);
  assert.equal(linearSearch([0, 1, 2, 3], 0), 0);
  assert.equal(linearSearch([0, 1, 2, 3], 2), 2);
  assert.equal(linearSearch([0, 1, 2, 3], 3), 3);
});
