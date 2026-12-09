import {
  renderInlineString,
  renderString,
} from "../../../../.storybook/nunjucks.js";
import TextInput from "../text-input/template.njk?raw";

import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

export default {
  title: "Components/Fieldset",
  argTypes: Object.fromEntries(
    Object.entries({
      legend: { control: "text" },
      headingLevel: { control: { type: "number", min: 0, max: 6 } },
      headingSize: {
        control: "inline-radio",
        options: ["xs", "s", "m", "l", "xl"],
      },
      html: { control: "text" },
      id: { control: "text" },
      hint: { control: "text" },
      smallerHint: { control: "boolean" },
      error: { control: "object" },
      fieldsetClasses: { control: "text" },
      fieldsetAttributes: { control: "object" },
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
    legend: "Fieldset",
    headingLevel: 1,
    headingSize: "xl",
    hint: "This is a <strong>hint</strong>.",
    html: Array(6)
      .fill("")
      .reduce(
        (prev, value, index) =>
          prev +
          renderInlineString(TextInput, {
            params: {
              label: "Text input",
              headingSize: "xs",
              hint: "This is a hint",
              name: `text-input${index + 1}`,
              id: `text-input${index + 1}`,
              size: [null, "xl", "l", "m", "s", "xs"][index] || null,
            },
          }),
        "",
      ),
    id: "fieldset-1",
  },
};
