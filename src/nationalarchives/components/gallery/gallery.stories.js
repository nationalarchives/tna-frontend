import { expect, fireEvent, userEvent, within } from "storybook/test";

import { renderString } from "../../../../.storybook/nunjucks.js";

import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

export default {
  title: "Components/Gallery",
  argTypes: Object.fromEntries(
    Object.entries({
      title: { control: "text" },
      headingLevel: { control: { type: "number", min: 1, max: 6 } },
      headingSize: { control: "inline-radio", options: ["s", "m", "l", "xl"] },
      body: { control: "text" },
      text: { control: "text" },
      items: { control: "object" },
      id: { control: "text" },
      bounded: { control: "boolean" },
      imageCountText: { control: "text" },
      previousText: { control: "text" },
      nextText: { control: "text" },
      previousAriaLabel: { control: "text" },
      nextAriaLabel: { control: "text" },
      thumbnailAriaLabel: { control: "text" },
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
  render: (params) => renderString(Template, { params }, { padded: true }),
};

const exampleHeight = 400,
  exampleWidth = 600;

export const Standard = {
  args: {
    items: Array(24)
      .fill({
        alt: "",
        width: "",
        height: "",
      })
      .map((item, index) => ({
        ...item,
        src: `https://picsum.photos/id/${index + 50}/${
          index % 3 === 0
            ? `${exampleWidth}/${exampleHeight}`
            : index % 3 === 1
              ? `${exampleWidth}/${exampleWidth}`
              : `${exampleHeight}/${exampleWidth}`
        }`,
        width: index % 3 === 0 ? exampleWidth : exampleHeight,
        height:
          index % 3 === 0
            ? exampleHeight
            : index % 3 === 1
              ? exampleHeight
              : exampleWidth,
        alt: `Photo ${index + 1}`,
        description: `This is photo number ${index + 1}`,
      })),
    id: "test",
    classes: "tna-gallery--demo",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      module = canvasElement.querySelector('[data-module="tna-gallery"]'),
      items = Array.from(canvasElement.querySelectorAll(".tna-gallery__item")),
      next = canvas.getByRole("button", { name: /next gallery image/i }),
      previous = canvas.getByRole("button", {
        name: /previous gallery image/i,
      });

    await expect(items[0]).toBeVisible();
    await expect(items[1]).not.toBeVisible();

    await userEvent.click(next);
    await expect(items[0]).not.toBeVisible();
    await expect(items[1]).toBeVisible();

    await userEvent.click(previous);
    await expect(items[0]).toBeVisible();
    await expect(items[1]).not.toBeVisible();

    await module.focus();
    await userEvent.keyboard("{End}");
    await expect(items[items.length - 1]).toBeVisible();

    await userEvent.keyboard("{Home}");
    await expect(items[0]).toBeVisible();

    await userEvent.keyboard("{ArrowRight}");
    await expect(items[1]).toBeVisible();

    await userEvent.keyboard("{ArrowLeft}");
    await expect(items[0]).toBeVisible();

    await userEvent.keyboard("{ArrowLeft}");
    await expect(items[items.length - 1]).toBeVisible();

    await userEvent.keyboard("{ArrowDown}");
    await expect(items[0]).toBeVisible();

    await userEvent.keyboard("{ArrowUp}");
    await expect(items[items.length - 1]).toBeVisible();

    await fireEvent.keyDown(module, { key: "Escape" });
    await expect(items[items.length - 1]).toBeVisible();

    const thumbnail = canvas.getByRole("button", {
      name: "Show gallery image 2 of 24",
    });
    await userEvent.click(thumbnail);
    await expect(items[1]).toBeVisible();
    await expect(
      canvasElement.querySelector(".tna-gallery__items"),
    ).toHaveFocus();
    await expect(
      canvasElement.querySelector(".tna-gallery__items"),
    ).toHaveAttribute("tabindex", "0");
    await userEvent.tab();
    await expect(
      canvasElement.querySelector(".tna-gallery__items"),
    ).not.toHaveAttribute("tabindex");

    thumbnail.removeAttribute("aria-controls");
    await userEvent.click(thumbnail);
    await expect(items.every((item) => item.hidden)).toBe(true);
    await expect(
      canvasElement.querySelector(
        ".tna-gallery__items--hide-item-titles > .tna-gallery__item-header",
      ),
    ).toBeEmptyDOMElement();
  },
};

export const Bounded = {
  args: {
    ...Standard.args,
    bounded: true,
  },
};

export const SingleImage = {
  args: {
    id: "single-image",
    items: [
      {
        src: "https://picsum.photos/id/50/600/400",
        width: 600,
        height: 400,
        alt: "A single photo",
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const item = canvasElement.querySelector(".tna-gallery__item"),
      navigation = canvasElement.querySelector(".tna-gallery__navigation"),
      module = canvasElement.querySelector('[data-module="tna-gallery"]');

    await expect(item).toBeVisible();
    await expect(navigation).toHaveAttribute("hidden");
    await expect(module).not.toHaveClass("tna-gallery--interactive");
  },
};
