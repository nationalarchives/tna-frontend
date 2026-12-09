import assert from "node:assert/strict";

import { JSDOM } from "jsdom";
import { test } from "vitest";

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

test("breakpoints use CSS property values when present", () => {
  const dom = new JSDOM("");
  const originalDocument = globalThis.document;
  const originalGetComputedStyle = globalThis.getComputedStyle;
  const root = dom.window.document.documentElement;
  root.style.setProperty("--media-breakpoint-tiny", "400px");
  root.style.setProperty("--media-breakpoint-small", "640px");
  root.style.setProperty("--media-breakpoint-medium", "900px");
  globalThis.document = dom.window.document;
  globalThis.getComputedStyle = dom.window.getComputedStyle;
  try {
    assert.deepEqual(breakpoints(), {
      tiny: "400px",
      small: "640px",
      medium: "900px",
    });
  } finally {
    globalThis.document = originalDocument;
    globalThis.getComputedStyle = originalGetComputedStyle;
    dom.window.close();
  }
});
