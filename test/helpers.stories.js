import { expect } from "storybook/test";

import {
  iso8601ToPrettyDatetime,
  updateTimeElement,
} from "../src/nationalarchives/lib/helpers.mjs";

export default {
  title: "Tests/Helpers",
  tags: ["!dev"],
  render: () => "",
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
