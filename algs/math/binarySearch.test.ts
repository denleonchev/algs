import assert from "node:assert";
import { test, it, describe } from "node:test";
import { binarySearch } from "./binarySearch.ts";

describe("binary search", () => {
  test("binarySearch([0, 1, 2, 3, 5, 10], 12), -1", () => {
    assert.equal(binarySearch([0, 1, 2, 3, 5, 10], 12), -1);
  });
  test("binarySearch([0, 1, 2, 3, 5, 10], 0), 0", () => {
    assert.equal(binarySearch([0, 1, 2, 3, 5, 10], 0), 0);
  });
  test("binarySearch([0, 1, 2, 3, 5, 10], 3), 3", () => {
    assert.equal(binarySearch([0, 1, 2, 3, 5, 10], 3), 3);
  });
  test("binarySearch([0, 1, 2, 3, 5, 10], 10), 5", () => {
    assert.equal(binarySearch([0, 1, 2, 3, 5, 10], 10), 5);
  });
});
