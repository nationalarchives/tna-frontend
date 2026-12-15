import { expect, test } from "vitest";
import { vi } from "vitest";
import { JSDOM } from "jsdom";
import { Table } from "../src/nationalarchives/components/table/table.mjs";
import { TableExpandable } from "../src/nationalarchives/components/table/TableExpandable.mjs";
import { TableScrollable } from "../src/nationalarchives/components/table/TableScrollable.mjs";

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

test("expandable table ignores incomplete or inapplicable tables", () => {
  const dom = new JSDOM("");
  const fixtures = [
    '<div class="tna-table-wrapper"></div>',
    `<div class="tna-table-wrapper" data-initial-rows="1">
      <table><thead><tr><th>Heading</th></tr></thead><tbody>
        <tr><td>One</td></tr><tr><td>Two</td></tr>
      </tbody></table>
    </div>`,
    `<div class="tna-table-wrapper" data-initial-rows="1">
      <table><thead><tr><th>Heading</th></tr></thead><tbody>
        <tr><td>One</td></tr>
        <tr class="tna-table__toggle-row"><td>
          <span class="tna-table__toggle-text"></span>
          <button class="tna-table__toggle-button"><span class="tna-button__text"></span></button>
        </td></tr>
      </tbody></table>
    </div>`,
  ];

  try {
    expect(() => new TableExpandable()).not.toThrow();

    fixtures.forEach((fixture) => {
      expect(
        () =>
          new TableExpandable(
            dom.window.document.createRange().createContextualFragment(fixture)
              .firstElementChild,
          ),
      ).not.toThrow();
    });

    const makeTable = (initialRows, rows, header = true) => {
      const module = dom.window.document.createElement("div");
      module.dataset.initialRows = initialRows;
      module.innerHTML = `<table>
        ${header ? "<thead><tr><th>Heading</th></tr></thead>" : ""}
        <tbody>
          ${rows.map((row) => `<tr><td>${row}</td></tr>`).join("")}
          <tr class="tna-table__toggle-row" hidden><td>
            <span class="tna-table__toggle-text"></span>
            <button class="tna-table__toggle-button"><span class="tna-button__text"></span></button>
          </td></tr>
        </tbody>
      </table>`;
      return module;
    };

    expect(
      () => new TableExpandable(makeTable("1", ["One", "Two"], false)),
    ).not.toThrow();
    expect(
      () => new TableExpandable(makeTable("0", ["One", "Two"])),
    ).not.toThrow();
    expect(() => new TableExpandable(makeTable("1", ["One"]))).not.toThrow();
    expect(
      () => new TableExpandable(makeTable("2", ["One", "Two"])),
    ).not.toThrow();
  } finally {
    dom.window.close();
  }
});

test("expandable table toggles rows and updates accessible labels", () => {
  const dom = new JSDOM("");

  try {
    const module = dom.window.document.createElement("div");
    module.dataset.initialRows = "1";
    module.innerHTML = `<table>
      <thead><tr><th>Heading</th></tr></thead>
      <tbody>
        <tr><td>One</td></tr>
        <tr><td>Two</td></tr>
        <tr><td>Three</td></tr>
        <tr class="tna-table__toggle-row" hidden><td>
          <span class="tna-table__toggle-text"></span>
          <button class="tna-table__toggle-button"><span class="tna-button__text"></span></button>
        </td></tr>
      </tbody>
    </table>`;
    const focus = vi.spyOn(module, "focus");
    const toggleButton = module.querySelector(".tna-table__toggle-button");
    const toggleText = module.querySelector(".tna-table__toggle-text");
    const rows = module.querySelectorAll("tbody tr");

    const expandable = new TableExpandable(module);

    expect(rows[0].hasAttribute("hidden")).toBe(false);
    expect(rows[1].hasAttribute("hidden")).toBe(true);
    expect(rows[2].hasAttribute("hidden")).toBe(true);
    expect(rows[3].hasAttribute("hidden")).toBe(false);
    expect(toggleText.innerText).toBe("Showing 1 of 3 rows");
    expect(toggleButton.getAttribute("aria-expanded")).toBe("false");
    expect(toggleButton.getAttribute("aria-label")).toBe(
      "Show all rows in this table",
    );
    expect(toggleButton.querySelector(".tna-button__text").textContent).toBe(
      "Show all rows",
    );

    toggleButton.click();

    expect(rows[1].hasAttribute("hidden")).toBe(false);
    expect(rows[2].hasAttribute("hidden")).toBe(false);
    expect(toggleText.innerText).toBe("Showing all 3 rows");
    expect(toggleButton.getAttribute("aria-expanded")).toBe("true");
    expect(toggleButton.getAttribute("aria-label")).toBe(
      "Show the first 1 rows in this table",
    );
    expect(toggleButton.querySelector(".tna-button__text").textContent).toBe(
      "Show first 1 rows",
    );

    toggleButton.click();

    expect(rows[1].hasAttribute("hidden")).toBe(true);
    expect(rows[2].hasAttribute("hidden")).toBe(true);
    expect(toggleButton.getAttribute("aria-expanded")).toBe("false");
    expect(focus).toHaveBeenCalledTimes(2);

    expandable.show(false);
    expect(rows[1].hasAttribute("hidden")).toBe(false);
    expect(rows[2].hasAttribute("hidden")).toBe(false);
    expect(focus).toHaveBeenCalledTimes(2);
  } finally {
    dom.window.close();
  }
});

test("scrollable table toggles its region attributes on resize", () => {
  const dom = new JSDOM("");
  let resize;
  const observe = vi.fn();

  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback) {
        resize = callback;
      }

      observe = observe;
    },
  );

  try {
    expect(() => new TableScrollable()).not.toThrow();
    const missingCaption = dom.window.document.createElement("div");
    expect(() => new TableScrollable(missingCaption)).not.toThrow();
    missingCaption.innerHTML = "<table><caption>Caption</caption></table>";
    expect(() => new TableScrollable(missingCaption)).not.toThrow();

    const module = dom.window.document.createElement("div");
    module.innerHTML =
      '<table><caption id="table-caption">Caption</caption></table>';
    const table = new TableScrollable(module);
    Object.defineProperty(module, "scrollWidth", {
      configurable: true,
      writable: true,
      value: 50,
    });

    expect(observe).toHaveBeenCalledWith(module);
    expect(table.isScrollable).toBe(false);

    resize([{ target: module, contentBoxSize: [{ inlineSize: 100 }] }]);
    expect(module.hasAttribute("tabindex")).toBe(false);

    module.scrollWidth = 101;
    resize([{ target: module, contentBoxSize: [{ inlineSize: 100 }] }]);
    expect(table.isScrollable).toBe(true);
    expect(module.getAttribute("tabindex")).toBe("0");
    expect(module.getAttribute("role")).toBe("region");
    expect(module.getAttribute("aria-labelledby")).toBe("table-caption");
    expect(module.classList.contains("tna-table-wrapper--scroll")).toBe(true);

    resize([{ target: module, contentBoxSize: [{ inlineSize: 100 }] }]);
    expect(module.getAttribute("tabindex")).toBe("0");

    module.scrollWidth = 100;
    resize([
      { target: module, contentBoxSize: [{ inlineSize: 100 }] },
      { target: module },
    ]);
    expect(table.isScrollable).toBe(false);
    expect(module.hasAttribute("tabindex")).toBe(false);
    expect(module.hasAttribute("role")).toBe(false);
    expect(module.hasAttribute("aria-labelledby")).toBe(false);
    expect(module.classList.contains("tna-table-wrapper--scroll")).toBe(false);

    resize([{ target: module, contentBoxSize: [] }]);
    expect(table.isScrollable).toBe(true);
  } finally {
    vi.unstubAllGlobals();
    dom.window.close();
  }
});
