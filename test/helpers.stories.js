import { expect } from "storybook/test";
import { checkTableForScroll } from "../src/nationalarchives/lib/helpers.mjs";

export default {
  title: "Tests/Helpers",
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
  },
};
