import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateEffort } from "../utils/formulas.ts";

test("uses the default of 2 hours per item", () => {
  assert.equal(calculateEffort(5), 10);
});

test("uses custom hours per item", () => {
  assert.equal(calculateEffort(5, 3), 15);
});

test("returns zero effort for zero items", () => {
  assert.equal(calculateEffort(0), 0);
});
