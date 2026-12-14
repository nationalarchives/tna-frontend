import nunjucks from "nunjucks";

import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

nunjucks.configure(import.meta.env.PROD ? "" : "src");

export default {
  title: "Components/Notification banner",
  argTypes: Object.fromEntries(
    Object.entries({
      heading: { control: "text" },
      headingLevel: { control: { type: "number", min: 1, max: 6 } },
      text: { control: "text" },
      colour: { control: "inline-radio", options: ["green", "red", "yellow"] },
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
  render: (params) => nunjucks.renderString(Template, { params }),
};

export const Standard = {
  args: {
    heading: "Notification",
    headingLevel: 2,
    text: "Your changes have been saved.",
    colour: "green",
  },
};
