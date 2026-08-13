import test from "node:test";
import assert from "node:assert/strict";
import { getNextIndex } from "../src/gallery.mjs";

test("getNextIndex wraps forward and backward through the gallery", () => {
  assert.equal(getNextIndex(0, 1, 9), 1);
  assert.equal(getNextIndex(8, 1, 9), 0);
  assert.equal(getNextIndex(0, -1, 9), 8);
});
