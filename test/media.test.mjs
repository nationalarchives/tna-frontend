import assert from "node:assert/strict";
import { test } from "vitest";
import { JSDOM } from "jsdom";
import { breakpoints } from "../src/nationalarchives/lib/media.mjs";

test("breakpoints use defaults when CSS properties are absent", () => {
  const dom = new JSDOM("");
  const originalDocument = globalThis.document;
  const originalGetComputedStyle = globalThis.getComputedStyle;
  globalThis.document = dom.window.document;
  globalThis.getComputedStyle = dom.window.getComputedStyle;
  try {
    assert.deepEqual(breakpoints(), {
      tiny: "480px",
      small: "768px",
      medium: "1024px",
    });
  } finally {
    globalThis.document = originalDocument;
    globalThis.getComputedStyle = originalGetComputedStyle;
    dom.window.close();
  }
});
