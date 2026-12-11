import { expect, fireEvent, userEvent, within } from "storybook/test";

import { renderString } from "../../../../.storybook/nunjucks.js";

import TextAreaCharacterCount from "./TextAreaCharacterCount.mjs";
import TextAreaItemisedRows from "./TextAreaItemisedRows.mjs";
import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

export default {
  title: "Components/Textarea",
  // eslint-disable-next-line no-secrets/no-secrets
  excludeStories: ["CharacterCountWithUnsupportedType"],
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
      value: { control: "text" },
      error: { control: "object" },
      characterCount: { control: "object" },
      spellcheck: { control: "boolean" },
      autocapitalize: {
        control: "select",
        options: ["off", "on", "words", "characters"],
      },
      autocorrect: { control: "boolean" },
      size: { control: "inline-radio", options: ["m", "l", "xl"] },
      rows: { control: "number" },
      autoVerticalResize: { control: "boolean" },
      itemiseRows: { control: "boolean" },
      itemiseRowsLabels: { control: "object" },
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
    label: "Enter your feedback",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback1",
    name: "feedback1",
    classes: "tna-textarea--demo",
  },
};

export const Predefined = {
  args: {
    label: "Edit your feedback",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback2",
    name: "feedback2",
    value: "I like this 👍🏼",
    classes: "tna-textarea--demo",
  },
};

export const WithHint = {
  args: {
    label: "Enter your feedback",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback3",
    name: "feedback3",
    hint: "What did you think?",
    classes: "tna-textarea--demo",
  },
};

export const Error = {
  args: {
    label: "Enter your feedback",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback4",
    name: "feedback4",
    error: {
      text: "Enter some feedback",
    },
    classes: "tna-textarea--demo",
  },
};

export const AutoResize = {
  args: {
    label: "Enter your feedback",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback5",
    name: "feedback5",
    autoVerticalResize: true,
    classes: "tna-textarea--demo",
  },
};

export const CharacterCount = {
  args: {
    label: "Enter your feedback",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback6",
    name: "feedback6",
    value: "I think this is a good idea",
    characterCount: {
      max: 100,
      debounceDuration: 100,
    },
    classes: "tna-textarea--demo",
  },
  play: async ({ canvasElement, step, args }) => {
    const canvas = within(canvasElement),
      $input = canvas.getByRole("textbox"),
      $staticCountLabel = canvasElement.querySelector("#feedback6-count"),
      $liveCount = canvasElement.querySelector(".tna-textarea-count"),
      $ariaCount = canvasElement.querySelector("[aria-live]");

    const { debounceDuration } = args.characterCount;

    const initialValue = $input.value;

    await step("Check initial state", async () => {
      await expect($input).toHaveValue("I think this is a good idea");
      await expect($input).not.toHaveClass("tna-textarea--error");
      await expect($staticCountLabel).toHaveTextContent(
        "You can enter up to 100 characters",
      );
      await expect($liveCount).toHaveTextContent(
        "You have 73 characters remaining",
      );
      await expect($liveCount).not.toHaveClass("tna-textarea-count--error");
      await expect($ariaCount).toHaveTextContent(
        "You have 73 characters remaining",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
    });

    await step("Add a line break", async () => {
      await userEvent.type($input, "{Enter}");
      await expect($input).not.toHaveClass("tna-textarea--error");
      await expect($staticCountLabel).toHaveTextContent(
        "You can enter up to 100 characters",
      );
      await expect($liveCount).toHaveTextContent(
        "You have 72 characters remaining",
      );
      await expect($liveCount).not.toHaveClass("tna-textarea-count--error");
      await expect($ariaCount).toHaveTextContent(
        "You have 73 characters remaining",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
      // Wait for the debounce
      await new Promise((resolve) =>
        setTimeout(resolve, debounceDuration * 1.5),
      );
      await expect($ariaCount).toHaveTextContent(
        "You have 72 characters remaining",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
    });

    await step("Type some text", async () => {
      await userEvent.type($input, "and some more text");
      await expect($input).not.toHaveClass("tna-textarea--error");
      await expect($staticCountLabel).toHaveTextContent(
        "You can enter up to 100 characters",
      );
      await expect($liveCount).toHaveTextContent(
        "You have 54 characters remaining",
      );
      await expect($liveCount).not.toHaveClass("tna-textarea-count--error");
      await expect($ariaCount).toHaveTextContent(
        "You have 72 characters remaining",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
      // Wait for the debounce
      await new Promise((resolve) =>
        setTimeout(resolve, debounceDuration * 1.5),
      );
      await expect($ariaCount).toHaveTextContent(
        "You have 54 characters remaining",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
    });

    await step("Type more text to reach near limit", async () => {
      await userEvent.type(
        $input,
        " and some more text and some more text and some more ",
      );
      await expect($input).not.toHaveClass("tna-textarea--error");
      await expect($staticCountLabel).toHaveTextContent(
        "You can enter up to 100 characters",
      );
      await expect($liveCount).toHaveTextContent(
        "You have 1 character remaining",
      );
      await expect($liveCount).not.toHaveClass("tna-textarea-count--error");
      await expect($ariaCount).toHaveTextContent(
        "You have 54 characters remaining",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
      // Wait for the debounce
      await new Promise((resolve) =>
        setTimeout(resolve, debounceDuration * 1.5),
      );
      await expect($ariaCount).toHaveTextContent(
        "You have 1 character remaining",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
    });

    await step("Type text to reach the limit", async () => {
      await userEvent.type($input, "t");
      await expect($input).not.toHaveClass("tna-textarea--error");
      await expect($staticCountLabel).toHaveTextContent(
        "You can enter up to 100 characters",
      );
      await expect($liveCount).toHaveTextContent(
        "You have 0 characters remaining",
      );
      await expect($liveCount).not.toHaveClass("tna-textarea-count--error");
      await expect($ariaCount).toHaveTextContent(
        "You have 1 character remaining",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
      // Wait for the debounce
      await new Promise((resolve) =>
        setTimeout(resolve, debounceDuration * 1.5),
      );
      await expect($ariaCount).toHaveTextContent(
        "You have 0 characters remaining",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
    });

    await step("Type text to exceed the limit", async () => {
      await userEvent.type($input, "e");
      await expect($input).toHaveClass("tna-textarea--error");
      await expect($staticCountLabel).toHaveTextContent(
        "You can enter up to 100 characters",
      );
      await expect($liveCount).toHaveTextContent(
        "You have 1 character too many",
      );
      await expect($liveCount).toHaveClass("tna-textarea-count--error");
      await expect($ariaCount).toHaveTextContent(
        "You have 0 characters remaining",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
      // Wait for the debounce
      await new Promise((resolve) =>
        setTimeout(resolve, debounceDuration * 1.5),
      );
      await expect($ariaCount).toHaveTextContent(
        "You have 1 character too many",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
    });

    await step("Type more text to exceed the limit further", async () => {
      await userEvent.type($input, "xt");
      await expect($input).toHaveClass("tna-textarea--error");
      await expect($staticCountLabel).toHaveTextContent(
        "You can enter up to 100 characters",
      );
      await expect($liveCount).toHaveTextContent(
        "You have 3 characters too many",
      );
      await expect($liveCount).toHaveClass("tna-textarea-count--error");
      await expect($ariaCount).toHaveTextContent(
        "You have 1 character too many",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
      // Wait for the debounce
      await new Promise((resolve) =>
        setTimeout(resolve, debounceDuration * 1.5),
      );
      await expect($ariaCount).toHaveTextContent(
        "You have 3 characters too many",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
    });

    await step(
      "Add an emoji and check that it counts as one character",
      async () => {
        await userEvent.type($input, "😊");
        await expect($input).toHaveClass("tna-textarea--error");
        await expect($staticCountLabel).toHaveTextContent(
          "You can enter up to 100 characters",
        );
        await expect($liveCount).toHaveTextContent(
          "You have 5 characters too many",
        );
        await expect($liveCount).toHaveClass("tna-textarea-count--error");
        await expect($ariaCount).toHaveTextContent(
          "You have 3 characters too many",
        );
        await expect($ariaCount).not.toHaveAttribute("aria-hidden");
        // Wait for the debounce
        await new Promise((resolve) =>
          setTimeout(resolve, debounceDuration * 1.5),
        );
        await expect($ariaCount).toHaveTextContent(
          "You have 5 characters too many",
        );
        await expect($ariaCount).not.toHaveAttribute("aria-hidden");
      },
    );

    await step("Remove some text to go back within the limit", async () => {
      // We have to press backspace twice to remove the two characters used for the emoji
      await userEvent.keyboard(
        "{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}",
      );
      await expect($input).not.toHaveClass("tna-textarea--error");
      await expect($staticCountLabel).toHaveTextContent(
        "You can enter up to 100 characters",
      );
      await expect($liveCount).toHaveTextContent(
        "You have 0 characters remaining",
      );
      await expect($liveCount).not.toHaveClass("tna-textarea-count--error");
      await expect($ariaCount).toHaveTextContent(
        "You have 5 characters too many",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
      // Wait for the debounce
      await new Promise((resolve) =>
        setTimeout(resolve, debounceDuration * 1.5),
      );
      await expect($ariaCount).toHaveTextContent(
        "You have 0 characters remaining",
      );
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
    });

    await step("Clear the input and type an emoji", async () => {
      await userEvent.clear($input);
      await userEvent.type($input, "👩🏻‍🚀");
      await expect($liveCount).toHaveTextContent(
        "You have 93 characters remaining",
      );
    });

    await step("Clear the input and type a composed character", async () => {
      await userEvent.clear($input);
      await userEvent.type($input, "cafȩ́");
      await expect($liveCount).toHaveTextContent(
        "You have 94 characters remaining",
      );
    });

    await step("Clear the input and type the initial value", async () => {
      await userEvent.clear($input);
      await userEvent.type($input, initialValue);
    });

    const legacyModule = $input.closest(".tna-form-item").cloneNode(true),
      legacyCounter = new TextAreaCharacterCount(legacyModule),
      legacyInput = legacyModule.querySelector(".tna-textarea");
    legacyCounter.countType = "characters";
    legacyCounter.segmenter = null;
    legacyInput.value = "👩🏻‍🚀";
    await expect(legacyCounter.getCurrentLength()).toBe(4);

    await $input.focus();
    $input.setRangeText(
      "Changed without an input event",
      0,
      $input.value.length,
    );
    await new Promise((resolve) => setTimeout(resolve, 1100));
    await expect($liveCount).toHaveTextContent(
      "You have 70 characters remaining",
    );
    await $input.blur();
  },
};

export const CharacterCountWithCustomMessages = {
  args: {
    label: "Enter a short message",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback10",
    name: "feedback10",
    value: "a",
    characterCount: {
      max: 2,
      initialText: "Maximum: {max}",
      messages: {
        remaining: {
          one: "{count} character remaining",
          other: "{count} characters remaining",
        },
        tooMany: {
          one: "{count} character too many",
          other: "{count} characters too many",
        },
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      input = canvas.getByRole("textbox"),
      liveCount = canvasElement.querySelector(".tna-textarea-count");

    await expect(
      canvasElement.querySelector("#feedback10-count"),
    ).toHaveTextContent("Maximum: 2");
    await expect(liveCount).toHaveTextContent("1 character remaining");

    await userEvent.type(input, "bc");
    await expect(liveCount).toHaveTextContent("1 character too many");

    await userEvent.clear(input);
    await expect(liveCount).toHaveTextContent("2 characters remaining");
  },
};

export const CharacterCountWithZeroMaximum = {
  args: {
    label: "Enter your feedback",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback12",
    name: "feedback12",
    characterCount: {
      max: 0,
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      input = canvas.getByRole("textbox"),
      liveCount = canvasElement.querySelector(".tna-textarea-count");

    await expect(liveCount).toHaveTextContent(
      "You can enter up to 0 characters",
    );
    await userEvent.type(input, "a");
    await expect(liveCount).toHaveTextContent(
      "You can enter up to 0 characters",
    );
  },
};

export const CharacterCountWithUnsupportedType = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  args: {
    ...CharacterCount.args,
  },
  play: ({ canvasElement }) => {
    const module = canvasElement
      .querySelector("#feedback6")
      .closest(".tna-form-item")
      .cloneNode(true);

    module.querySelector(".tna-textarea").dataset.countType = "unsupported";
    expect(() => new TextAreaCharacterCount(module)).toThrow(
      "Unsupported count type: unsupported",
    );

    const unsupportedCounter = Object.create(TextAreaCharacterCount.prototype);
    unsupportedCounter.$formFieldInput = { value: "" };
    unsupportedCounter.countType = "unsupported";
    expect(unsupportedCounter.getCurrentLength()).toBe(0);
  },
};

export const CharacterCountCharacters = {
  args: {
    label: "Enter your feedback",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback5",
    name: "feedback5",
    value: "",
    characterCount: {
      max: 100,
      debounceDuration: 100,
      countType: "characters",
    },
    classes: "tna-textarea--demo",
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  play: async ({ canvasElement, step, args }) => {
    const canvas = within(canvasElement),
      $input = canvas.getByRole("textbox"),
      $liveCount = canvasElement.querySelector(".tna-textarea-count");

    const { debounceDuration } = args.characterCount;

    await step("Clear the input and type an emoji", async () => {
      await userEvent.type($input, "👩🏻‍🚀");
      await expect($liveCount).toHaveTextContent(
        "You have 99 characters remaining",
      );
    });

    await step("Clear the input", async () => {
      await userEvent.clear($input);
      await expect($liveCount).toHaveTextContent(
        "You have 100 characters remaining",
      );
    });

    await step("Clear the input and type a composed character", async () => {
      await userEvent.type($input, "cafȩ́");
      await expect($liveCount).toHaveTextContent(
        "You have 96 characters remaining",
      );
    });

    // Wait for the debounce
    await new Promise((resolve) => setTimeout(resolve, debounceDuration * 1.5));

    await step("Clear the input and type the initial value", async () => {
      await userEvent.clear($input);
    });

    await $input.blur();
  },
};

export const CharacterCountWithThreshold = {
  args: {
    label: "Enter your feedback",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback7",
    name: "feedback7",
    value: "I think this is a good idea",
    characterCount: {
      max: 100,
      debounceDuration: 100,
      threshold: 80,
    },
    classes: "tna-textarea--demo",
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement),
      $input = canvas.getByRole("textbox"),
      $staticCountLabel = canvasElement.querySelector("#feedback7-count"),
      $liveCount = canvasElement.querySelector(".tna-textarea-count"),
      $ariaCount = canvasElement.querySelector("[aria-live]");

    const initialValue = $input.value;

    await step("Check initial state", async () => {
      await expect($input).toHaveValue("I think this is a good idea");
      await expect($input).not.toHaveClass("tna-textarea--error");
      await expect($liveCount).not.toBeVisible();
      await expect($ariaCount).toHaveAttribute("aria-hidden", "true");
    });

    await step("Type some text", async () => {
      await userEvent.type($input, " and some more text");
      await expect($input).not.toHaveClass("tna-textarea--error");
      await expect($liveCount).not.toBeVisible();
      await expect($ariaCount).toHaveAttribute("aria-hidden", "true");
    });

    await step("Type more text to reach threshold", async () => {
      await userEvent.type(
        $input,
        " and some more text and some more text and ",
      );
      await expect($input).not.toHaveClass("tna-textarea--error");
      await expect($liveCount).toBeVisible();
      await expect($ariaCount).not.toHaveAttribute("aria-hidden");
    });

    await step("Remove some text to go back within the threshold", async () => {
      await userEvent.keyboard(
        "{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}",
      );
      await expect($liveCount).not.toBeVisible();
      await expect($ariaCount).toHaveAttribute("aria-hidden", "true");
    });

    await step("Clear the input and type the initial value", async () => {
      await userEvent.clear($input);
      await userEvent.type($input, initialValue);
      await expect($input).not.toHaveClass("tna-textarea--error");
      await expect($staticCountLabel).toHaveTextContent(
        "You can enter up to 100 characters",
      );
      await expect($liveCount).toHaveTextContent(
        "You have 73 characters remaining",
      );
      await expect($liveCount).not.toHaveClass("tna-textarea-count--error");
      await expect($ariaCount).toHaveTextContent(
        "You have 73 characters remaining",
      );
      await expect($ariaCount).toHaveAttribute("aria-hidden", "true");
    });

    await $input.blur();
  },
};

export const CharacterCountWords = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  args: {
    label: "Enter your feedback",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback8",
    name: "feedback8",
    characterCount: {
      max: 10,
      countType: "words",
      debounceDuration: 100,
    },
    classes: "tna-textarea--demo",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      $input = canvas.getByRole("textbox"),
      $liveCount = canvasElement.querySelector(".tna-textarea-count");

    await userEvent.type($input, "one two three four five");
    await expect($liveCount).toHaveTextContent("You have 5 words remaining");

    await userEvent.type($input, " six seven eight nine ten");
    await expect($liveCount).toHaveTextContent("You have 0 words remaining");

    await userEvent.type($input, " eleven");
    await expect($liveCount).toHaveTextContent("You have 1 word too many");

    await userEvent.clear($input);
    await expect($liveCount).toHaveTextContent("You have 10 words remaining");

    const legacyModule = $input.closest(".tna-form-item").cloneNode(true),
      legacyCounter = new TextAreaCharacterCount(legacyModule);
    legacyCounter.segmenter = null;
    legacyModule.querySelector(".tna-textarea").value = "one  two\nthree";
    await expect(legacyCounter.getCurrentLength()).toBe(3);
  },
};

export const ItemiseRows = {
  args: {
    label: "Search series",
    headingLevel: 4,
    headingSize: "m",
    id: "feedback9",
    name: "feedback9",
    value: "   Series 1\n   \nSeries 2   \n   Series 3   ",
    itemiseRows: true,
    classes: "tna-textarea--demo",
    formItemAttributes: {
      "data-enhanced-hint": "Enter a series and press enter",
    },
  },
  play: async ({ canvasElement, step, args }) => {
    const canvas = within(canvasElement),
      $input = canvas.getByRole("textbox"),
      $button = canvas.getByRole("button", {
        name: `Add to list for '${args.label}'`,
      }),
      $helper = canvasElement.querySelector(`#${args.id}-list-helper`),
      $ariaLive = canvasElement.querySelector("[aria-live]"),
      $list = canvas.getByRole("list");

    await step("Check initial state", async () => {
      await expect($ariaLive).toHaveAttribute("aria-live", "assertive");

      await expect($input.getAttribute("aria-describedby")).toContain(
        `${args.id}-hint`,
      );
      await expect($input.getAttribute("aria-describedby")).toContain(
        `${args.id}-list-helper`,
      );

      await expect($helper).toHaveTextContent("3 items added");
      await expect($list.children).toHaveLength(3);
      await expect($ariaLive).toHaveTextContent("");

      await fireEvent.keyUp(canvasElement.querySelector(".tna-textarea"));
      await expect($list.children).toHaveLength(3);
    });

    await step("Enter a blank item", async () => {
      await fireEvent.keyPress($input, { key: "Enter", code: "Enter" });
      await expect($ariaLive).toHaveTextContent("Enter an item to add");
      await expect($list.children).toHaveLength(3);
    });

    await step("Enter an item", async () => {
      await userEvent.type($input, "Series 4");
      await userEvent.click($button);
      await expect($helper).toHaveTextContent("4 items added");
      await expect($ariaLive).toHaveTextContent("'Series 4' added");
      await expect($list.children).toHaveLength(4);
      await expect($input).toHaveValue("");
      await expect($input).toHaveFocus();
    });

    await step("Enter another item", async () => {
      await userEvent.type($input, "Series 5");
      await fireEvent.keyPress($input, { key: "Enter", code: "Enter" });
      await expect($helper).toHaveTextContent("5 items added");
      await expect($ariaLive).toHaveTextContent("'Series 5' added");
      await expect($list.children).toHaveLength(5);
      await expect($input).toHaveValue("");
      await expect($input).toHaveFocus();
    });

    await step("Remove an item", async () => {
      await userEvent.click($list.querySelector("li:nth-child(2) button"));
      await expect($helper).toHaveTextContent("4 items added");
      await expect($ariaLive).toHaveTextContent("'Series 2' removed");
      await expect($list.children).toHaveLength(4);
      await expect($input).toHaveValue("");
      await expect($list).toHaveFocus();
    });

    await step("Remove all items", async () => {
      while ($list.children.length > 0) {
        await userEvent.click($list.querySelector("li:first-child button"));
      }
      await expect($helper).toHaveTextContent("0 items added");
      await expect($list.children).toHaveLength(0);
      await expect($input).toHaveValue("");
      await expect($input).toHaveFocus();
    });

    await step("Add a new item", async () => {
      await userEvent.type($input, "Test");
      await userEvent.click($button);
      await expect($helper).toHaveTextContent("1 item added");
      await expect($ariaLive).toHaveTextContent("'Test' added");
      await expect($list.children).toHaveLength(1);
      await expect($input).toHaveValue("");
      await expect($input).toHaveFocus();
    });

    await step("Add a duplicate item", async () => {
      await userEvent.type($input, "Test");
      await userEvent.click($button);
      await expect($helper).toHaveTextContent("1 item added");
      await expect($ariaLive).toHaveTextContent("'Test' already added");
      await expect($list.children).toHaveLength(1);
      await expect($input).toHaveValue("");
      await expect($input).toHaveFocus();
    });

    await step(
      "Add a duplicate item with different casing and whitespace",
      async () => {
        await userEvent.type($input, "  tEST   ");
        await userEvent.click($button);
        await expect($helper).toHaveTextContent("1 item added");
        await expect($ariaLive).toHaveTextContent("'tEST' already added");
        await expect($list.children).toHaveLength(1);
        await expect($input).toHaveValue("");
        await expect($input).toHaveFocus();
      },
    );

    await step("Test invalid module", async () => {
      const invalidModule = $input.closest(".tna-form-item").cloneNode(true);
      const hiddenInputModule = invalidModule.cloneNode(true),
        hiddenInputRows = new TextAreaItemisedRows(hiddenInputModule);
      await expect(hiddenInputRows.$formFieldNewInput).toBeUndefined();

      const defaultHintModule = invalidModule.cloneNode(true);
      defaultHintModule.setAttribute("lang", "");
      const defaultHintTextarea =
        defaultHintModule.querySelector(".tna-textarea");
      defaultHintTextarea.removeAttribute("hidden");
      defaultHintTextarea.dataset.itemiseRowsLabels = JSON.stringify({
        count: { other: "{count} items added" },
      });
      defaultHintModule
        .querySelectorAll(
          ".tna-text-input, .tna-button, .tna-form-item__hint, [aria-live], #feedback9-list-helper, .tna-compound-filters",
        )
        .forEach(($element) => $element.remove());
      const defaultHintRows = new TextAreaItemisedRows(defaultHintModule);
      await expect(
        defaultHintModule.querySelector(".tna-form-item__hint"),
      ).toHaveTextContent("Enter an item and press enter");
      defaultHintRows.removeValue("Not in the list");
      await expect(defaultHintRows.values).toEqual(["Test"]);

      invalidModule.querySelector(".tna-textarea").removeAttribute("hidden");
      const replacementInput = document.createElement("input");
      replacementInput.className = "tna-textarea";
      invalidModule
        .querySelector(".tna-textarea")
        .replaceWith(replacementInput);
      expect(() => new TextAreaItemisedRows(invalidModule)).toThrow(
        "Expected a textarea element",
      );
    });
  },
};

export const ItemiseRowsWithCustomCount = {
  args: {
    ...ItemiseRows.args,
    id: "feedback11",
    name: "feedback11",
    hint: "This hint is replaced when the list is enhanced",
    formItemAttributes: {},
    itemiseRowsLabels: {
      enhancedHint: "Enter a series and press enter",
      count: {
        other: "{count} series added",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      list = canvas.getByRole("list"),
      helper = canvasElement.querySelector("#feedback11-list-helper");

    await expect(helper).toHaveTextContent("3 series added");

    await userEvent.click(list.querySelector("li:first-child button"));
    await userEvent.click(list.querySelector("li:first-child button"));
    await expect(helper).toHaveTextContent("1 series added");

    await userEvent.click(list.querySelector("li:first-child button"));
    await expect(helper).toHaveTextContent("0 series added");
  },
};

export const ItemiseRowsWithEmptyCountMessages = {
  args: {
    ...ItemiseRows.args,
    id: "feedback13",
    name: "feedback13",
    formItemAttributes: {},
    itemiseRowsLabels: {
      count: {
        one: "",
        other: "",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      list = canvas.getByRole("list"),
      helper = canvasElement.querySelector("#feedback13-list-helper");

    await expect(helper).toHaveTextContent("3 items added");
    await userEvent.click(list.querySelector("li:first-child button"));
    await expect(helper).toHaveTextContent("2 items added");
  },
};
