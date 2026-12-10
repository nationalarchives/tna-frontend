import { expect } from "storybook/test";

import {
  checkTableForScroll,
  iso8601ToPrettyDatetime,
  updateTimeElement,
} from "../src/nationalarchives/lib/helpers.mjs";

export default {
  title: "Tests/Helpers",
  tags: ["!dev"],
  render: () => "",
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

    await step("Adds and removes managed scroll region attributes", () => {
      const wrapper = document.createElement("div");
      const table = document.createElement("table");
      const caption = document.createElement("caption");
      caption.textContent = "Scrollable table";
      table.append(caption);
      wrapper.append(table);
      canvasElement.append(wrapper);
      let scrollWidth = 200;
      Object.defineProperties(wrapper, {
        clientWidth: { get: () => 100 },
        scrollWidth: { get: () => scrollWidth },
      });

      try {
        checkTableForScroll(wrapper);
        expect(caption.id).toMatch(/^table-caption-/);
        expect(wrapper.dataset.tableScrollInitialised).toBe("true");
        expect(wrapper.getAttribute("tabindex")).toBe("0");
        expect(wrapper.getAttribute("role")).toBe("region");
        expect(wrapper.getAttribute("aria-labelledby")).toBe(caption.id);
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

        const noCaptionWrapper = document.createElement("div");
        canvasElement.append(noCaptionWrapper);
        Object.defineProperties(noCaptionWrapper, {
          clientWidth: { value: 100 },
          scrollWidth: { value: 200 },
        });
        checkTableForScroll(noCaptionWrapper);
        expect(noCaptionWrapper.getAttribute("tabindex")).toBe("0");
        expect(noCaptionWrapper.getAttribute("role")).toBe("region");
        expect(noCaptionWrapper.hasAttribute("aria-labelledby")).toBe(false);
        noCaptionWrapper.remove();
      } finally {
        wrapper.remove();
      }
    });
  },
};

export const DateTimeHelpers = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  play: async ({ step }) => {
    await step("Formats date and time values", () => {
      expect(iso8601ToPrettyDatetime("2001-02-03")).toBe(
        "Saturday 3 February 2001",
      );
      expect(iso8601ToPrettyDatetime("2001-02-03T12:30")).toBe(
        "Saturday 3 February 2001, 12:30",
      );
      expect(iso8601ToPrettyDatetime("2001-02-03T12:30:45")).toBe(
        "Saturday 3 February 2001, 12:30:45",
      );
      expect(iso8601ToPrettyDatetime(100000000000)).toBe(
        "Saturday 3 March 1973, 09:46:40",
      );
      expect(() => iso8601ToPrettyDatetime(null)).toThrow(
        "No datetime provided",
      );
      expect(() => iso8601ToPrettyDatetime("invalid")).toThrow(
        "Invalid datetime provided",
      );
    });

    await step(
      "Updates valid time elements without replacing equivalent text",
      () => {
        const time = document.createElement("time");
        time.setAttribute("datetime", "2001-02-03");
        time.textContent = "Original date";
        updateTimeElement(time);
        expect(time.textContent).toBe("Saturday 3 February 2001");
        expect(time.getAttribute("title")).toBe("Original date");

        const equivalentTime = document.createElement("time");
        equivalentTime.setAttribute("datetime", "2001-02-03");
        equivalentTime.textContent = "3 February 2001";
        updateTimeElement(equivalentTime);
        expect(equivalentTime.textContent).toBe("3 February 2001");
        expect(equivalentTime.hasAttribute("title")).toBe(false);
      },
    );

    await step("Leaves missing and invalid time elements unchanged", () => {
      for (const datetime of [null, "invalid"]) {
        const time = document.createElement("time");
        time.textContent = "Original date";
        if (datetime) {
          time.setAttribute("datetime", datetime);
        }
        updateTimeElement(time);
        expect(time.textContent).toBe("Original date");
        expect(time.hasAttribute("title")).toBe(false);
      }
    });
  },
};
