import { expect, userEvent, within } from "storybook/test";

import {
  renderInlineString,
  renderString,
  wrapHtml,
} from "../../../../.storybook/nunjucks.js";
import TextInput from "../text-input/template.njk?raw";

import { ErrorSummary } from "./error-summary.mjs";
import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

export default {
  title: "Components/Error summary",
  argTypes: Object.fromEntries(
    Object.entries({
      title: { control: "text" },
      headingLevel: { control: { type: "number", min: 1, max: 6 } },
      items: { control: "object" },
      disableAutoFocus: { control: "boolean" },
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
    items: [
      {
        text: "Enter your full name",
        href: "#",
      },
      {
        text: "The date of the record cannot be in the future",
        href: "#",
      },
    ],
    disableAutoFocus: true,
    classes: "tna-error-summary--demo",
  },
};

const FormTemplate = ({ items }) =>
  wrapHtml(
    `${renderInlineString(Template, {
      params: {
        items: Array(items)
          .fill("")
          .map((item, index) => ({
            text: `Error on field ${index + 1}`,
            href: `#input-${index + 1}`,
          })),
        disableAutoFocus: true,
        classes: "tna-error-summary--demo",
      },
    })}${Array(items)
      .fill("")
      .map((item, index) =>
        renderInlineString(TextInput, {
          params: {
            label: `Field ${index + 1}`,
            id: `input-${index + 1}`,
            name: `input-${index + 1}`,
            error: {
              text: "There is a problem",
            },
          },
        }),
      )
      .join("")}`,
    { padded: true },
  );

export const ScrollExample = FormTemplate.bind({});
ScrollExample.args = {
  items: 24,
};
ScrollExample.play = async ({ canvasElement }) => {
  const canvas = within(canvasElement),
    link = canvas.getByRole("link", { name: "Error on field 1" }),
    input = canvasElement.querySelector("#input-1");

  await userEvent.click(link);
  await expect(input).toHaveFocus();
};

const FocusTargetsTemplate = () =>
  wrapHtml(
    `${renderInlineString(Template, {
      params: {
        items: [
          { text: "Checkbox", href: "#checkbox" },
          { text: "Radio", href: "#radio" },
          { text: "Upper fieldset input", href: "#upper-input" },
          { text: "Lower fieldset input", href: "#lower-input" },
          { text: "Explicit label", href: "#explicit-input" },
          { text: "Wrapped label", href: "#wrapped-input" },
          { text: "Unlabelled input", href: "#unlabelled-input" },
          { text: "Missing input", href: "#missing-input" },
          { text: "Empty fragment", href: "#" },
          { text: "Not a link" },
        ],
      },
    })}
    <fieldset>
      <legend>Checkbox and radio group</legend>
      <input id="checkbox" type="checkbox" aria-label="Checkbox" style="width: 24px; height: 24px">
      <input id="radio" type="radio" aria-label="Radio" style="width: 24px; height: 24px">
    </fieldset>
    <fieldset>
      <legend>Upper fieldset</legend>
      <label for="upper-input">Upper fieldset label</label>
      <input id="upper-input">
    </fieldset>
    <fieldset>
      <legend>Lower fieldset</legend>
      <div style="height: 500px"></div>
      <label for="lower-input">Lower fieldset label</label>
      <input id="lower-input">
    </fieldset>
    <label for="explicit-input">Explicitly associated label</label>
    <input id="explicit-input">
    <label>Parent label <input id="wrapped-input"></label>
    <input id="unlabelled-input" aria-label="Unlabelled input">`,
    { padded: true },
  );

export const FocusTargets = {
  render: FocusTargetsTemplate,
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      summary = canvasElement.querySelector(".tna-error-summary");

    const errorSummary = new ErrorSummary(null);
    await expect(
      errorSummary.getFragmentFromUrl("https://example.com"),
    ).toBeNull();
    await expect(summary).toHaveFocus();
    await expect(summary).toHaveAttribute("tabindex", "-1");

    await userEvent.click(canvas.getByText("Not a link"));
    const clickLink = async (name) => {
      const link = canvas.getByRole("link", { name });
      link.addEventListener("click", (event) => event.preventDefault(), {
        once: true,
      });
      await userEvent.click(link);
    };

    await clickLink("Empty fragment");

    for (const [name, id] of [
      ["Checkbox", "checkbox"],
      ["Radio", "radio"],
      ["Upper fieldset input", "upper-input"],
      ["Lower fieldset input", "lower-input"],
      ["Explicit label", "explicit-input"],
      ["Wrapped label", "wrapped-input"],
      ["Unlabelled input", null],
      ["Missing input", null],
    ]) {
      await clickLink(name);
      if (id) {
        await expect(canvasElement.querySelector(`#${id}`)).toHaveFocus();
      }
    }
  },
};
