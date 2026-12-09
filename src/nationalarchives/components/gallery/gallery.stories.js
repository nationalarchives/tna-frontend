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
};

export const Bounded = {
  args: {
    ...Standard.args,
    bounded: true,
  },
};
