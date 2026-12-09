import { expect, fireEvent, userEvent, within } from "storybook/test";

import { renderString } from "../../../../.storybook/nunjucks.js";

import { FileInputDroppable } from "./file-input.mjs";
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

export const DroppableMultiple = {
  args: {
    ...Multiple.args,
    id: "file5",
    name: "file5",
    droppable: true,
    labels: {
      noFilesSelected: "No documents selected",
      chooseFiles: "Choose documents",
      orDropFiles: "or drop documents",
      dropFilesHere: "Drop documents here",
      enteredDropZone: "Entered upload area",
      leftDropZone: "Left upload area",
      fileSelected: "{count} document selected",
      filesSelected: "{count} documents selected",
      selected: {
        one: "{count} document selected",
        other: "{count} documents selected",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      input = canvas.getByLabelText("Upload a file"),
      area = canvasElement.querySelector(".tna-file-input__droppable"),
      status = canvasElement.querySelector(".tna-file-input__droppable-status"),
      ariaLabel = canvasElement.querySelector(
        ".tna-file-input__droppable .tna-visually-hidden",
      );

    const createDropModule = (includeInput = true) => {
      const module = document.createElement("div");
      const body = document.createElement("div");
      body.classList.add("tna-form-item__body");
      if (includeInput) {
        const fileInput = document.createElement("input");
        fileInput.classList.add("tna-file-input");
        fileInput.type = "file";
        body.append(fileInput);
      }
      module.append(body);
      return module;
    };

    expect(new FileInputDroppable(null).$module).toBeNull();
    expect(
      new FileInputDroppable(document.createElement("div")).$body,
    ).toBeNull();
    expect(new FileInputDroppable(createDropModule(false)).$input).toBeNull();

    await expect(status).toHaveTextContent("No documents selected");
    await expect(
      canvasElement.querySelector(".tna-file-input__droppable-buttons"),
    ).toHaveTextContent("Choose documentsor drop documents");
    await expect(area).toHaveAttribute(
      "data-drop-files-here",
      "Drop documents here",
    );

    const emptyTransfer = new DataTransfer();
    fireEvent.dragEnter(input, { dataTransfer: emptyTransfer });
    await expect(area).toHaveClass("tna-file-input__droppable--over");
    await expect(ariaLabel).toHaveTextContent("Entered upload area");
    fireEvent.dragLeave(input);
    await expect(area).not.toHaveClass("tna-file-input__droppable--over");
    await expect(ariaLabel).toHaveTextContent("Left upload area");
    fireEvent.dragEnd(input);
    await expect(ariaLabel).toHaveTextContent("Left upload area");

    const textDropModule = createDropModule();
    const textDroppable = new FileInputDroppable(textDropModule);
    textDroppable.showDropTarget({
      dataTransfer: { types: ["text/plain"], items: [] },
    });
    await expect(
      textDropModule.querySelector(".tna-file-input__droppable"),
    ).not.toHaveClass("tna-file-input__droppable--over");

    const firstFile = new File(["first"], "first.txt", {
      type: "text/plain",
    });
    const fileDropModule = createDropModule();
    const fileDroppable = new FileInputDroppable(fileDropModule);
    fileDroppable.showDropTarget({
      dataTransfer: { types: ["Files"], items: [{}] },
    });
    const fileDropArea = fileDropModule.querySelector(
      ".tna-file-input__droppable",
    );
    await expect(fileDropArea).toHaveClass(
      "tna-file-input__droppable--over-multiple",
    );
    fileDroppable.hideDropTarget();
    await expect(fileDropArea).not.toHaveClass(
      "tna-file-input__droppable--over-multiple",
    );

    const secondFile = new File(["second"], "second.txt", {
      type: "text/plain",
    });
    await userEvent.upload(input, [firstFile, secondFile]);
    await expect(status).toHaveTextContent("2 documents selected");
    await expect(area).not.toHaveClass("tna-file-input__droppable--empty");

    await userEvent.upload(input, firstFile);
    await expect(status).toHaveTextContent("1 document selected");
    fireEvent.drop(input);
    await expect(status).toHaveTextContent("1 document selected");

    input.value = "";
    await fireEvent.change(input);
    await expect(status).toHaveTextContent("No documents selected");
    await expect(area).toHaveClass("tna-file-input__droppable--empty");
  },
};
