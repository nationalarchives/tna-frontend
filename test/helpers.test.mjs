import assert from "node:assert/strict";
import { afterAll, beforeAll, test } from "vitest";
import { JSDOM } from "jsdom";
import {
  iso8601ToPrettyDatetime,
  updateTimeElement,
} from "../src/nationalarchives/lib/helpers.mjs";

const originalTimezone = process.env.TZ;
beforeAll(() => {
  process.env.TZ = "UTC";
});
afterAll(() => {
  if (originalTimezone === undefined) {
    delete process.env.TZ;
  } else {
    process.env.TZ = originalTimezone;
  }
});

test("date formatting rejects missing or invalid values", () => {
  assert.throws(() => iso8601ToPrettyDatetime(), /No datetime provided/);
  for (const value of ["invalid", "2001-02-03T12", "2001-02-03 12"]) {
    assert.throws(
      () => iso8601ToPrettyDatetime(value),
      /Invalid datetime provided/,
    );
  }
});

for (const [input, expected] of [
  ["2001", "Monday 1 January 2001"],
  ["2001-02", "Thursday 1 February 2001"],
  ["2001-02-03", "Saturday 3 February 2001"],
  ["2001-02-03T12:30", "Saturday 3 February 2001, 12:30"],
  ["2001-02-03T12:30Z", "Saturday 3 February 2001, 12:30"],
  ["2001-02-03T12:30:45", "Saturday 3 February 2001, 12:30:45"],
  ["2001-02-03T12:30:45Z", "Saturday 3 February 2001, 12:30:45"],
  ["2001-02-03T12:30:45+00:00", "Saturday 3 February 2001, 12:30:45"],
  ["2001-02-03T12:30:45+01:00", "Saturday 3 February 2001, 11:30:45"],
  ["2001-02-03T12:30:45-00:00", "Saturday 3 February 2001, 12:30:45"],
  ["2001-02-03T12:30:45-01:00", "Saturday 3 February 2001, 13:30:45"],
  ["2001-02-03T12:30+00:00", "Saturday 3 February 2001, 12:30"],
  ["2001-02-03T12:30+01:00", "Saturday 3 February 2001, 11:30"],
  ["2001-02-03T12:30-00:00", "Saturday 3 February 2001, 12:30"],
  ["2001-02-03T12:30-01:00", "Saturday 3 February 2001, 13:30"],
  ["2001-02-03T00:00", "Saturday 3 February 2001, 00:00"],
  ["2001-02-03 12:30", "Saturday 3 February 2001, 12:30"],
  ["2001-02-03 12:30Z", "Saturday 3 February 2001, 12:30"],
  ["2001-02-03 12:30:45", "Saturday 3 February 2001, 12:30:45"],
  ["2001-02-03 12:30:45Z", "Saturday 3 February 2001, 12:30:45"],
  ["2001-02-03 12:30:45+00:00", "Saturday 3 February 2001, 12:30:45"],
  ["2001-02-03 12:30:45+01:00", "Saturday 3 February 2001, 11:30:45"],
  ["2001-02-03 12:30:45-00:00", "Saturday 3 February 2001, 12:30:45"],
  ["2001-02-03 12:30:45-01:00", "Saturday 3 February 2001, 13:30:45"],
  ["2001-02-03 12:30+00:00", "Saturday 3 February 2001, 12:30"],
  ["2001-02-03 12:30+01:00", "Saturday 3 February 2001, 11:30"],
  ["2001-02-03 12:30-00:00", "Saturday 3 February 2001, 12:30"],
  ["2001-02-03 12:30-01:00", "Saturday 3 February 2001, 13:30"],
  ["2001-02-03 00:00", "Saturday 3 February 2001, 00:00"],
  [100000000000, "Saturday 3 March 1973, 09:46:40"],
  [100000020000, "Saturday 3 March 1973, 09:47"],
  [99964800000, "Saturday 3 March 1973, 00:00"],
]) {
  test(`formats datetime ${input}`, () => {
    assert.equal(iso8601ToPrettyDatetime(input), expected);
  });
}

for (const [datetime, initial, expected, title] of [
  [null, "ORIGINAL DATE STRING", "ORIGINAL DATE STRING", null],
  ["invalid", "ORIGINAL DATE STRING", "ORIGINAL DATE STRING", null],
  [
    "2026-03-05T13:48:29Z",
    "ORIGINAL DATE STRING",
    "Thursday 5 March 2026, 13:48:29",
    "ORIGINAL DATE STRING",
  ],
  [
    "2026-03-05",
    "ORIGINAL DATE STRING",
    "Thursday 5 March 2026",
    "ORIGINAL DATE STRING",
  ],
  [
    "2026-03-05 13:48:29Z",
    "ORIGINAL DATE STRING",
    "Thursday 5 March 2026, 13:48:29",
    "ORIGINAL DATE STRING",
  ],
  [
    "2026-03-05T13:48:29",
    "ORIGINAL DATE STRING",
    "Thursday 5 March 2026, 13:48:29",
    "ORIGINAL DATE STRING",
  ],
  [
    "2026-03-05 13:48:29",
    "ORIGINAL DATE STRING",
    "Thursday 5 March 2026, 13:48:29",
    "ORIGINAL DATE STRING",
  ],
  [
    "2026-03-05T13:48:29-05:00",
    "ORIGINAL DATE STRING",
    "Thursday 5 March 2026, 18:48:29",
    "ORIGINAL DATE STRING",
  ],
  [
    "2026-03-05 13:48:29-05:00",
    "ORIGINAL DATE STRING",
    "Thursday 5 March 2026, 18:48:29",
    "ORIGINAL DATE STRING",
  ],
  [
    "2026-03-05T13:48:29Z",
    "Thursday 5 March 2026, 13:48:29",
    "Thursday 5 March 2026, 13:48:29",
    null,
  ],
  [
    "2026-03-05T13:48:29Z",
    "5 March 2026, 13:48:29",
    "5 March 2026, 13:48:29",
    null,
  ],
  [
    "2026-03-05T13:48:29Z",
    "Thursday 5 March 2026",
    "Thursday 5 March 2026",
    null,
  ],
  ["2026-03-05T13:48:29Z", "5 March 2026", "5 March 2026", null],
]) {
  test(`updates time element ${datetime} (${initial})`, () => {
    const dom = new JSDOM("");
    try {
      const el = dom.window.document.createElement("time");
      el.textContent = initial;
      if (datetime !== null) el.setAttribute("datetime", datetime);
      updateTimeElement(el);
      assert.equal(el.textContent, expected);
      assert.equal(el.getAttribute("title"), title);
    } finally {
      dom.window.close();
    }
  });
}
