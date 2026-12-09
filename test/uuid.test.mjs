import assert from "node:assert/strict";
import { test } from "vitest";
import uuidv4 from "../src/nationalarchives/lib/uuid.mjs";

test("UUIDs are unique", () => {
  assert.notEqual(uuidv4(), uuidv4());
});
