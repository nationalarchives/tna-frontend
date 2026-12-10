import { expect, test } from "vitest";
import { JSDOM } from "jsdom";
import { Table } from "../src/nationalarchives/components/table/table.mjs";

test("table can be initialized with or without a module", () => {
  const dom = new JSDOM("");
  try {
    expect(() => new Table()).not.toThrow();
    expect(
      () => new Table(dom.window.document.createElement("div")),
    ).not.toThrow();
  } finally {
    dom.window.close();
  }
});
