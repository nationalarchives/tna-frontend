import { expect, userEvent, waitFor } from "storybook/test";

import { renderString } from "../../../../.storybook/nunjucks.js";

import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

export default {
  title: "Components/Table",
  excludeStories: ["ScrollableTest", "ExpandableTest"],
  argTypes: Object.fromEntries(
    Object.entries({
      id: { control: "text" },
      caption: { control: "text" },
      head: { control: "object" },
      body: { control: "object" },
      foot: { control: "object" },
      firstColumnHeader: { control: "boolean" },
      expandableInitialRows: { control: "number", min: 1, step: 1 },
      classes: { control: "text" },
      attributes: { control: "object" },
    }).map(([key, value]) => [
      key,
      {
        ...value,
        description: macroOptions.find((option) => option.name === key)
          ?.description,
        table: {
          type: {
            summary: macroOptions.find((option) => option.name === key)?.type,
          },
          defaultValue: {
            summary: macroOptions.find((option) => option.name === key)
              ?.default,
          },
        },
      },
    ]),
  ),
  parameters: {
    chromatic: { delay: 1000 },
  },
  render: (params) => renderString(Template, { params }, { padded: true }),
};

export const Standard = {
  args: {
    id: "table-example-1",
    caption: "Records added and removed between 2020 and 2022.",
    firstColumnHeader: true,
    head: [
      { text: "Year" },
      { text: "Chinese zodiac sign" },
      { text: "Records added", numeric: true },
      { text: "Size (megabytes)", numeric: true },
    ],
    body: [
      [{ text: "2020" }, { text: "Rat" }, { text: "123,456" }, { text: "789" }],
      [{ text: "2021" }, { text: "Ox" }, { text: "456,789" }, { text: "123" }],
      [
        { text: "2022" },
        { text: "Tiger" },
        { text: "42,424" },
        { text: "1,337" },
      ],
    ],
    foot: [[{ text: "Totals" }, {}, { text: "622,669" }, { text: "2,249" }]],
  },
};

export const Scrollable = {
  args: {
    id: "table-example-2",
    caption: "Some long words in the English language.",
    firstColumnHeader: true,
    head: [
      { text: "Word" },
      { text: "Letters", numeric: true },
      { text: "In context" },
      { text: "Definition" },
    ],
    body: [
      [
        { text: "Pneumonoultramicroscopicsilicovolcanoconiosis" },
        { text: "45" },
        { text: "He died from pneumonoultramicroscopicsilicovolcanoconiosis" },
        {
          text: "a lung disease caused by inhalation of very fine silicate or quartz dust",
        },
      ],
      [
        { text: "Supercalifragilisticexpialidocious" },
        { text: "34" },
        {
          text: "Supercalifragilisticexpialidocious; even if the sound of it is something quite atrocious",
        },
        { text: "" },
      ],
      [
        { text: "Floccinaucinihilipilification" },
        { text: "29" },
        {
          text: "I am very offended by my friend's floccinaucinihilipilification of my amazing new vocabulary",
        },
        { text: "the act or habit of assessing something as worthless" },
      ],
    ],
  },
};

export const Expandable = {
  args: {
    id: "table-example-3",
    caption:
      "Browsers used to access nationalarchives.gov.uk from January to November 2026.",
    firstColumnHeader: true,
    expandableInitialRows: 5,
    head: [
      { text: "Browser" },
      { text: "Users", numeric: true },
      { text: "Users (percentage)", numeric: true },
    ],
    body: [
      [
        { text: "Chrome" },
        { text: "3,491,340", numeric: true },
        { text: "58.99%", numeric: true },
      ],
      [
        { text: "Safari" },
        { text: "1,665,098", numeric: true },
        { text: "28.13%", numeric: true },
      ],
      [
        { text: "Edge" },
        { text: "381,575", numeric: true },
        { text: "6.45%", numeric: true },
      ],
      [
        { text: "Samsung Internet" },
        { text: "185,211", numeric: true },
        { text: "3.13%", numeric: true },
      ],
      [
        { text: "Firefox" },
        { text: "76,543", numeric: true },
        { text: "1.29%", numeric: true },
      ],
      [
        { text: "Android Webview" },
        { text: "49,475", numeric: true },
        { text: "0.84%", numeric: true },
      ],
      [
        { text: "Safari (in-app)" },
        { text: "26,313", numeric: true },
        { text: "0.44%", numeric: true },
      ],
      [
        { text: "Opera" },
        { text: "16,751", numeric: true },
        { text: "0.28%", numeric: true },
      ],
      [
        { text: "Amazon Silk" },
        { text: "10,587", numeric: true },
        { text: "0.18%", numeric: true },
      ],
      [
        { text: "(not set)" },
        { text: "9,119", numeric: true },
        { text: "0.15%", numeric: true },
      ],
      [
        { text: "Mozilla Compatible Agent" },
        { text: "3,414", numeric: true },
        { text: "0.06%", numeric: true },
      ],
      [
        { text: "YaBrowser" },
        { text: "1,608", numeric: true },
        { text: "0.03%", numeric: true },
      ],
      // [
      //   { text: "UC Browser" },
      //   { text: "1,354", numeric: true },
      //   { text: "0.02%", numeric: true },
      // ],
      // [
      //   { text: "Internet Explorer" },
      //   { text: "947", numeric: true },
      //   { text: "0.02%", numeric: true },
      // ],
      // [
      //   { text: "Phoenix Browser" },
      //   { text: "212", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Whale Browser" },
      //   { text: "173", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Aloha Browser" },
      //   { text: "171", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Android Browser" },
      //   { text: "107", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Android Runtime" },
      //   { text: "85", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "DuckDuckGo Browser" },
      //   { text: "58", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Seznam" },
      //   { text: "57", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Meta Quest Browser" },
      //   { text: "52", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Vivaldi" },
      //   { text: "52", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Puffin" },
      //   { text: "11", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Nintendo Browser" },
      //   { text: "9", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "PaleMoon" },
      //   { text: "9", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Iron" },
      //   { text: "5", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Opera Mini" },
      //   { text: "4", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "SeaMonkey" },
      //   { text: "4", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Waterfox" },
      //   { text: "4", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Maxthon" },
      //   { text: "3", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "BrowserNG" },
      //   { text: "2", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Mozilla" },
      //   { text: "2", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Galeon" },
      //   { text: "1", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Lynx" },
      //   { text: "1", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
      // [
      //   { text: "Playstation 4" },
      //   { text: "1", numeric: true },
      //   { text: "Less than 0.01%", numeric: true },
      // ],
    ],
    foot: [
      [
        { text: "Total" },
        { text: "100", numeric: true },
        { text: "100%", numeric: true },
      ],
    ],
  },
};

export const ScrollableTest = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  globals: {
    viewport: { value: "medium" },
  },
  args: {
    ...Standard.args,
    id: "table-example-4",
  },
  play: async ({ canvasElement, step, args }) => {
    const $wrapperWrapper = document.createElement("div"),
      $wrapper = canvasElement.querySelector(".tna-table-wrapper");

    await canvasElement
      .querySelector(".tna-template__body")
      .appendChild($wrapperWrapper);
    await $wrapperWrapper.appendChild($wrapper);

    await step("Sets up scrollable table wrapper", async () => {
      await waitFor(
        () => {
          expect($wrapper.classList.contains("tna-table-wrapper--scroll")).toBe(
            false,
          );
          expect($wrapper.scrollWidth).toBe($wrapper.clientWidth);
        },
        { timeout: 5000 },
      );
      expect($wrapper.getAttribute("tabindex")).toBe("0");
      expect($wrapper.getAttribute("role")).toBe("region");
      expect($wrapper.getAttribute("aria-labelledby")).toBe(
        `${args.id}-caption`,
      );
      expect($wrapper.getAttribute("tabindex")).toBe("0");
    });

    await step("Handles scrollable table wrapper resizing", async () => {
      $wrapperWrapper.style.setProperty("width", "200px");
      await waitFor(
        () => {
          expect($wrapper.classList.contains("tna-table-wrapper--scroll")).toBe(
            true,
          );
          expect($wrapper.scrollWidth).toBeGreaterThan($wrapper.clientWidth);
        },
        { timeout: 5000 },
      );
      expect($wrapper.scrollWidth).toBeGreaterThan($wrapper.clientWidth);
      expect($wrapper.getAttribute("tabindex")).toBe("0");
      expect($wrapper.getAttribute("role")).toBe("region");
      expect($wrapper.getAttribute("aria-labelledby")).toBe(
        `${args.id}-caption`,
      );

      $wrapperWrapper.style.setProperty("width", "");
      await waitFor(
        () => {
          expect($wrapper.classList.contains("tna-table-wrapper--scroll")).toBe(
            false,
          );
          expect($wrapper.hasAttribute("tabindex")).toBe(false);
          expect($wrapper.hasAttribute("role")).toBe(false);
          expect($wrapper.hasAttribute("aria-labelledby")).toBe(false);
        },
        { timeout: 5000 },
      );
      expect($wrapper.hasAttribute("tabindex")).toBe(false);
      expect($wrapper.hasAttribute("role")).toBe(false);
      expect($wrapper.hasAttribute("aria-labelledby")).toBe(false);

      $wrapperWrapper.style.setProperty("width", "50px");
      await waitFor(
        () => {
          expect($wrapper.classList.contains("tna-table-wrapper--scroll")).toBe(
            true,
          );
          expect($wrapper.scrollWidth).toBeGreaterThan($wrapper.clientWidth);
        },
        { timeout: 5000 },
      );
      expect($wrapper.scrollWidth).toBeGreaterThan($wrapper.clientWidth);
      expect($wrapper.getAttribute("tabindex")).toBe("0");
      expect($wrapper.getAttribute("role")).toBe("region");
      expect($wrapper.getAttribute("aria-labelledby")).toBe(
        `${args.id}-caption`,
      );
      expect($wrapper.classList.contains("tna-table-wrapper--scroll")).toBe(
        true,
      );
    });

    await step("Handles negative tabindex scrolling tables", async () => {
      $wrapper.setAttribute("tabindex", "-1");
      $wrapperWrapper.style.setProperty("width", "200px");
      await waitFor(() => expect($wrapper.getAttribute("tabindex")).toBe("0"), {
        timeout: 5000,
      });
      expect($wrapper.scrollWidth).toBeGreaterThan($wrapper.clientWidth);
      expect($wrapper.getAttribute("tabindex")).toBe("0");
      expect($wrapper.getAttribute("role")).toBe("region");
      expect($wrapper.getAttribute("aria-labelledby")).toBe(
        `${args.id}-caption`,
      );
      expect($wrapper.classList.contains("tna-table-wrapper--scroll")).toBe(
        true,
      );
    });
  },
};

export const ExpandableTest = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  args: {
    ...Expandable.args,
  },
  play: async ({ canvasElement, step, args }) => {
    const $table = canvasElement.querySelector("table"),
      tableId = $table?.id,
      $expandText = $table.querySelector(".tna-table__toggle-text"),
      $expandButton = $table.querySelector(".tna-table__toggle-button"),
      initialRows = args.expandableInitialRows,
      allRows = args.body.length;

    await step("Initial state", async () => {
      await expect($table.querySelectorAll("tbody tr").length).toEqual(
        allRows + 1,
      );
      await expect(
        $table.querySelectorAll("tbody tr:not([hidden])").length,
      ).toEqual(initialRows + 1);
      await expect($expandText.textContent).toBe(
        `Showing ${initialRows} of ${allRows} rows`,
      );
      await expect($expandButton.textContent).toContain("Show all rows");
      await expect($expandButton.getAttribute("aria-label")).toContain(
        `Show all ${allRows} rows in this table`,
      );
      await expect($expandButton.getAttribute("aria-expanded")).toBe("false");
      await expect($expandButton.getAttribute("aria-controls")).toBe(tableId);
      await expect($table.getAttribute("aria-labelledby")).toContain(
        `${tableId}-caption`,
      );
      await expect($table.getAttribute("aria-labelledby")).toContain(
        `${tableId}-expand-state`,
      );
      await expect($expandText.textContent).toBe(
        `Showing ${initialRows} of ${allRows} rows`,
      );
      await expect($expandText.getAttribute("aria-live")).toBe("polite");
    });

    await step("Expand table", async () => {
      await userEvent.click($expandButton);
      await expect(
        $table.querySelectorAll("tbody tr:not([hidden])").length,
      ).toEqual(allRows + 1);
      await expect($expandText.textContent).toBe(`Showing all ${allRows} rows`);
      await expect($expandButton.textContent).toContain("Show fewer rows");
      await expect($expandButton.getAttribute("aria-label")).toContain(
        `Show the first ${initialRows} rows in this table`,
      );
      await expect($expandButton.getAttribute("aria-expanded")).toBe("true");
      await expect($expandText.textContent).toBe(`Showing all ${allRows} rows`);
    });

    await step("Collapse table", async () => {
      await userEvent.click($expandButton);
      await expect(
        $table.querySelectorAll("tbody tr:not([hidden])").length,
      ).toEqual(initialRows + 1);
      await expect($expandText.textContent).toBe(
        `Showing ${initialRows} of ${allRows} rows`,
      );
      await expect($expandButton.textContent).toContain("Show all rows");
      await expect($expandButton.getAttribute("aria-label")).toContain(
        `Show all ${allRows} rows in this table`,
      );
      await expect($expandButton.getAttribute("aria-expanded")).toBe("false");
      await expect($expandText.textContent).toBe(
        `Showing ${initialRows} of ${allRows} rows`,
      );
    });
  },
};
