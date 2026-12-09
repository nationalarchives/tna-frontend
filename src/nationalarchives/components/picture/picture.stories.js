import { expect, fireEvent, userEvent, within } from "storybook/test";

import { renderString } from "../../../../.storybook/nunjucks.js";

import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

export default {
  title: "Components/Picture",
  argTypes: Object.fromEntries(
    Object.entries({
      src: { control: "text" },
      alt: { control: "text" },
      width: { control: "number" },
      height: { control: "number" },
      sources: { control: "object" },
      caption: { control: "text" },
      informationLabelOpen: { control: "text" },
      informationLabelClose: { control: "text" },
      informationItemHeadingLevel: {
        control: { type: "number", min: 1, max: 6 },
      },
      information: { control: "object" },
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

export const Standard = {
  args: {
    src: "https://www.nationalarchives.gov.uk/wp-content/uploads/2024/12/tna-building-800px.jpg",
    alt: "The National Archives office",
    width: 600,
    height: 400,
    caption: "<p>This is a pretty image</p>",
    informationItemHeadingLevel: 3,
    information: [
      {
        id: "transcript",
        title: "Transcript",
        body: "<p>Lorem ipsum transcript</p>",
      },
      {
        id: "translation",
        title: "Translation",
        body: "<p>Lorem ipsum translation</p>",
      },
    ],
    classes: "tna-picture--demo",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      toggle = canvas.getByRole("button", { name: "Open transcript" }),
      transcript = canvasElement.querySelector(".tna-picture__transcript");

    await expect(toggle).toBeVisible();
    await expect(transcript).not.toBeVisible();

    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(toggle).toHaveTextContent("Close transcript");
    await expect(transcript).toBeVisible();

    await fireEvent.keyDown(transcript, { key: "Tab" });
    await expect(transcript).toBeVisible();

    await fireEvent.keyDown(transcript, { key: "Escape" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toHaveTextContent("Open transcript");
    await expect(transcript).not.toBeVisible();
    await expect(toggle).toHaveFocus();

    await userEvent.click(toggle);
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(transcript).not.toBeVisible();
  },
};
