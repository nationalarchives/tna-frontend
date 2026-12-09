import { expect, fireEvent, userEvent, within } from "storybook/test";

import { renderString } from "../../../../.storybook/nunjucks.js";

import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

export default {
  title: "Components/File input",
  argTypes: Object.fromEntries(
    Object.entries({
      label: { control: "text" },
      headingLevel: { control: { type: "number", min: 0, max: 6 } },
      headingSize: {
        control: "inline-radio",
        options: ["xs", "s", "m", "l", "xl"],
      },
      id: { control: "text" },
      name: { control: "text" },
      hint: { control: "text" },
      multiple: { control: "boolean" },
      droppable: { control: "boolean" },
      labels: { control: "object" },
      error: { control: "object" },
      formItemClasses: { control: "text" },
      formItemAttributes: { control: "object" },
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
    label: "Upload a file",
    headingLevel: 4,
    headingSize: "m",
    id: "file1",
    name: "file1",
    classes: "tna-text-input--demo",
  },
};

export const WithHint = {
  args: {
    label: "Upload a file",
    headingLevel: 4,
    headingSize: "m",
    id: "file2",
    name: "file2",
    hint: "What people call you by",
    classes: "tna-text-input--demo",
  },
};

export const Error = {
  args: {
    label: "Upload a file",
    headingLevel: 4,
    headingSize: "m",
    id: "file3",
    name: "file3",
    error: {
      text: "Select a file",
    },
    classes: "tna-text-input--demo",
  },
};

export const Multiple = {
  args: {
    label: "Upload a file",
    headingLevel: 4,
    headingSize: "m",
    id: "file4",
    name: "file4",
    multiple: true,
    classes: "tna-text-input--demo",
  },
};

export const Droppable = {
  args: {
    label: "Upload a file",
    headingLevel: 4,
    headingSize: "m",
    id: "file4",
    name: "file4",
    droppable: true,
    classes: "tna-text-input--demo",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      input = canvas.getByLabelText("Upload a file"),
      area = canvasElement.querySelector(".tna-file-input__droppable"),
      file = new File(["example"], "example.txt", { type: "text/plain" });

    await userEvent.upload(input, file);
    await expect(area).not.toHaveClass("tna-file-input__droppable--empty");
    await expect(
      canvasElement.querySelector(".tna-file-input__droppable-status"),
    ).toHaveTextContent("example.txt");

    input.value = "";
    await fireEvent.change(input);
    await expect(area).toHaveClass("tna-file-input__droppable--empty");
  },
};
