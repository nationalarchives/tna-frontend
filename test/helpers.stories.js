import { expect } from "storybook/test";
import {
  checkTableForScroll,
  iso8601ToPrettyDatetime,
  updateTimeElement,
} from "../src/nationalarchives/lib/helpers.mjs";

export default {
  title: "Tests/Helpers",
  render: () => "",
};

export const Iso8601ToPrettyDatetime = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  play: async ({ step }) => {
    await step("No datetime", async () => {
      expect(() => iso8601ToPrettyDatetime()).toThrow("No datetime provided");
    });

    for (const testDatetime of ["invalid", "2001-02-03T12", "2001-02-03 12"]) {
      await step(`Invalid datetime (${testDatetime})`, async () => {
        expect(() => iso8601ToPrettyDatetime(testDatetime)).toThrow(
          "Invalid datetime provided",
        );
      });
    }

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
      await step(`Valid datetime (${input})`, async () => {
        expect(() => iso8601ToPrettyDatetime(input)).not.toThrow();
        expect(iso8601ToPrettyDatetime(input)).toEqual(expected);
      });
    }
  },
};

export const UpdateTimeElement = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  play: async ({ step }) => {
    const originalDateString = "ORIGINAL DATE STRING";

    const $originalEl = document.createElement("time");
    $originalEl.textContent = originalDateString;

    await step("No datetime", async () => {
      const $el = $originalEl.cloneNode(true);
      updateTimeElement($el);
      expect($el.getAttribute("title")).toBeNull();
      expect($el.textContent).toEqual(originalDateString);
    });

    await step("Plain", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "2026-03-05T13:48:29Z");
      updateTimeElement($el);
      expect($el.getAttribute("title")).toEqual(originalDateString);
      expect($el.textContent).toEqual("Thursday 5 March 2026, 13:48:29");
    });

    await step("Invalid datetime", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "invalid");
      updateTimeElement($el);
      expect($el.getAttribute("title")).toBeNull();
      expect($el.textContent).toEqual(originalDateString);
    });

    await step("No time", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "2026-03-05");
      updateTimeElement($el);
      expect($el.getAttribute("title")).toEqual(originalDateString);
      expect($el.textContent).toEqual("Thursday 5 March 2026");
    });

    await step("Older ISO 8601 format", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "2026-03-05 13:48:29Z");
      updateTimeElement($el);
      expect($el.getAttribute("title")).toEqual(originalDateString);
      expect($el.textContent).toEqual("Thursday 5 March 2026, 13:48:29");
    });

    await step("No zulu", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "2026-03-05T13:48:29");
      updateTimeElement($el);
      expect($el.getAttribute("title")).toEqual(originalDateString);
      expect($el.textContent).toEqual("Thursday 5 March 2026, 13:48:29");
    });

    await step("No zulu, older ISO 8601 format", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "2026-03-05 13:48:29");
      updateTimeElement($el);
      expect($el.getAttribute("title")).toEqual(originalDateString);
      expect($el.textContent).toEqual("Thursday 5 March 2026, 13:48:29");
    });

    await step("Timezone offset", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "2026-03-05T13:48:29-05:00");
      updateTimeElement($el);
      expect($el.getAttribute("title")).toEqual(originalDateString);
      expect($el.textContent).toEqual("Thursday 5 March 2026, 18:48:29");
    });

    await step("Timezone offset, older ISO 8601 format", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "2026-03-05 13:48:29-05:00");
      updateTimeElement($el);
      expect($el.getAttribute("title")).toEqual(originalDateString);
      expect($el.textContent).toEqual("Thursday 5 March 2026, 18:48:29");
    });

    await step("Already formatted", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "2026-03-05T13:48:29Z");
      $el.textContent = "Thursday 5 March 2026, 13:48:29";
      updateTimeElement($el);
      expect($el.hasAttribute("title")).toBeFalsy();
      expect($el.textContent).toEqual("Thursday 5 March 2026, 13:48:29");
    });

    await step("Already paritally formatted no day", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "2026-03-05T13:48:29Z");
      $el.textContent = "5 March 2026, 13:48:29";
      updateTimeElement($el);
      expect($el.hasAttribute("title")).toBeFalsy();
      expect($el.textContent).toEqual("5 March 2026, 13:48:29");
    });

    await step("Already paritally formatted no time", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "2026-03-05T13:48:29Z");
      $el.textContent = "Thursday 5 March 2026";
      updateTimeElement($el);
      expect($el.hasAttribute("title")).toBeFalsy();
      expect($el.textContent).toEqual("Thursday 5 March 2026");
    });

    await step("Already paritally formatted no day or time", async () => {
      const $el = $originalEl.cloneNode(true);
      $el.setAttribute("datetime", "2026-03-05T13:48:29Z");
      $el.textContent = "5 March 2026";
      updateTimeElement($el);
      expect($el.hasAttribute("title")).toBeFalsy();
      expect($el.textContent).toEqual("5 March 2026");
    });
  },
};

export const CheckTableForScroll = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  play: async ({ canvasElement, step }) => {
    await step("Preserves explicitly supplied scroll region attributes", () => {
      const wrapper = document.createElement("div");
      wrapper.style.cssText = "width: 100px; overflow: auto";
      wrapper.innerHTML =
        '<table style="width: 50px"><caption id="caption">Table</caption></table>';
      wrapper.setAttribute("tabindex", "0");
      wrapper.setAttribute("role", "region");
      wrapper.setAttribute("aria-labelledby", "caption");
      canvasElement.append(wrapper);
      const table = wrapper.querySelector("table");

      try {
        expect(wrapper.scrollWidth).toBe(wrapper.clientWidth);
        checkTableForScroll(wrapper);
        expect(wrapper.getAttribute("tabindex")).toBe("0");

        table.style.width = "200px";
        expect(wrapper.scrollWidth).toBeGreaterThan(wrapper.clientWidth);
        wrapper.focus();
        expect(document.activeElement).toBe(wrapper);
        expect(wrapper.getAttribute("tabindex")).toBe("0");
        expect(wrapper.getAttribute("role")).toBe("region");
        expect(wrapper.getAttribute("aria-labelledby")).toBe("caption");
        checkTableForScroll(wrapper);
        expect(wrapper.classList.contains("tna-table-wrapper--scroll")).toBe(
          true,
        );

        table.style.width = "50px";
        checkTableForScroll(wrapper);
        expect(wrapper.getAttribute("tabindex")).toBe("0");
        expect(wrapper.getAttribute("role")).toBe("region");
        expect(wrapper.getAttribute("aria-labelledby")).toBe("caption");
        expect(wrapper.classList.contains("tna-table-wrapper--scroll")).toBe(
          false,
        );
      } finally {
        wrapper.remove();
      }
    });

    await step("Adds and removes automatically managed attributes", () => {
      const wrapper = document.createElement("div");
      wrapper.innerHTML = "<table><caption>Table</caption></table>";
      let scrollWidth = 200;
      Object.defineProperties(wrapper, {
        clientWidth: { get: () => 100 },
        scrollWidth: { get: () => scrollWidth },
      });

      checkTableForScroll(wrapper);
      expect(wrapper.getAttribute("tabindex")).toBe("0");
      expect(wrapper.getAttribute("role")).toBe("region");
      expect(wrapper.getAttribute("aria-labelledby")).toBe(
        wrapper.querySelector("caption").id,
      );
      expect(wrapper.classList.contains("tna-table-wrapper--scroll")).toBe(
        true,
      );

      scrollWidth = 100;
      checkTableForScroll(wrapper);
      expect(wrapper.hasAttribute("tabindex")).toBe(false);
      expect(wrapper.hasAttribute("role")).toBe(false);
      expect(wrapper.hasAttribute("aria-labelledby")).toBe(false);
      expect(wrapper.classList.contains("tna-table-wrapper--scroll")).toBe(
        false,
      );
    });

    await step("Makes a negatively indexed scrolling wrapper focusable", () => {
      const wrapper = document.createElement("div");
      wrapper.setAttribute("tabindex", "-1");
      Object.defineProperties(wrapper, {
        clientWidth: { value: 100 },
        scrollWidth: { value: 200 },
      });

      checkTableForScroll(wrapper);
      expect(wrapper.getAttribute("tabindex")).toBe("0");
    });
  },
};
