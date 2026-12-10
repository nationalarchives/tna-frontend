import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { JSDOM } from "jsdom";
import { initAll } from "../src/nationalarchives/all.mjs";

let dom;
let printQuery;

beforeEach(() => {
  dom = new JSDOM(
    `<!doctype html>
      <html class="tna-template--enhance-time-elements">
        <head></head>
        <body>
          <div data-module="tna-accordion"></div>
          <div data-module="tna-breadcrumbs"></div>
          <div data-module="tna-code-block"></div>
          <div data-module="tna-cookie-banner"></div>
          <div data-module="tna-date-input-progressive"></div>
          <div data-module="tna-error-summary"></div>
          <div data-module="tna-file-input"></div>
          <div data-module="tna-footer"></div>
          <div data-module="tna-gallery"></div>
          <div data-module="tna-global-header"></div>
          <div data-module="tna-header"></div>
          <div data-module="tna-picture"></div>
          <div data-module="tna-sidebar-sections"></div>
          <div data-module="tna-skip-links"></div>
          <div data-module="tna-tabs"></div>
          <div data-module="tna-textarea-itemised-rows"></div>
          <div data-module="tna-textarea-character-count"></div>
          <div data-module="tna-text-input-password"></div>
          <div class="tna-table-wrapper"><table><caption>Table</caption></table></div>
          <time datetime="2026-03-05">ORIGINAL DATE STRING</time>
          <details class="tna-details__details"></details>
          <div class="tna-accordion__content" hidden></div>
          <div class="tna-picture__transcript" hidden></div>
        </body>
      </html>`,
    { url: "https://example.test/" },
  );
  vi.stubGlobal("window", dom.window);
  vi.stubGlobal("document", dom.window.document);
  vi.stubGlobal("HTMLElement", dom.window.HTMLElement);
  vi.stubGlobal(
    "getComputedStyle",
    dom.window.getComputedStyle.bind(dom.window),
  );
  Object.defineProperty(dom.window.HTMLElement.prototype, "innerText", {
    configurable: true,
    get() {
      return this.textContent;
    },
    set(value) {
      this.textContent = value;
    },
  });
  printQuery = new dom.window.EventTarget();
  dom.window.matchMedia = vi.fn((query) =>
    query === "print" ? printQuery : { matches: false },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  dom.window.close();
});

test("initAll initializes page and scoped modules and handles input and print changes", () => {
  initAll();

  expect(
    document.documentElement.classList.contains("tna-template--js-enabled"),
  ).toBe(true);
  expect(document.querySelector("time").textContent).toBe(
    "Thursday 5 March 2026",
  );

  window.dispatchEvent(new window.Event("touchstart"));
  window.dispatchEvent(
    new window.KeyboardEvent("keydown", { key: "Tab", bubbles: true }),
  );
  window.dispatchEvent(new window.MouseEvent("mousedown", { bubbles: true }));
  expect(
    document.documentElement.classList.contains("tna-template--touched"),
  ).toBe(true);
  expect(
    document.documentElement.classList.contains("tna-template--clicked"),
  ).toBe(true);
  window.dispatchEvent(new window.Event("resize"));

  const printEvent = new window.Event("change");
  Object.defineProperty(printEvent, "matches", { value: true });
  printQuery.dispatchEvent(printEvent);
  expect(document.querySelector("details").hasAttribute("open")).toBe(true);
  expect(
    document.querySelector(".tna-accordion__content").hasAttribute("hidden"),
  ).toBe(false);

  document.querySelector("details").dataset.wasClosed = "";
  document.querySelector(".tna-accordion__content").dataset.wasClosed = "";
  const screenEvent = new window.Event("change");
  Object.defineProperty(screenEvent, "matches", { value: false });
  printQuery.dispatchEvent(screenEvent);
  expect(document.querySelector("details").hasAttribute("open")).toBe(false);
  expect(
    document.querySelector(".tna-accordion__content").hasAttribute("hidden"),
  ).toBe(true);

  initAll({ scope: document.body });
  expect(() => initAll({ scope: "body" })).toThrow(
    "Scope must be an HTMLElement",
  );
});
