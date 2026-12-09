import { expect, userEvent, within } from "storybook/test";

import { renderString } from "../../../../.storybook/nunjucks.js";
import { customViewports } from "../../../../.storybook/viewports";

import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

export default {
  title: "Components/Breadcrumbs",
  argTypes: Object.fromEntries(
    Object.entries({
      items: { control: "object" },
      noCollapse: { control: "boolean" },
      labelText: { control: "text" },
      expandLabel: { control: "text" },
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
  parameters: {
    viewport: {
      options: customViewports,
    },
  },
  render: (params) => renderString(Template, { params }, { padded: true }),
};

export const Standard = {
  args: {
    items: [
      {
        text: "Alpha",
        href: "#/alpha",
      },
      {
        text: "Beta",
        href: "#/beta",
      },
      {
        text: "Gamma",
        href: "#/gamma",
      },
      {
        text: "Delta",
        href: "#/delta",
      },
      {
        text: "Epsilon",
        href: "#/epsilon",
      },
    ],
    classes: "tna-breadcrumbs--demo",
  },
};

export const NoCollapse = {
  parameters: {
    chromatic: {
      viewports: [customViewports.small.styles.width.replace(/px$/u, "")],
    },
  },
  globals: {
    viewport: { value: "small" },
  },
  args: {
    ...Standard.args,
    noCollapse: true,
  },
};

export const Mobile = {
  parameters: {
    chromatic: {
      viewports: [customViewports.small.styles.width.replace(/px$/u, "")],
    },
  },
  globals: {
    viewport: { value: "small" },
  },
  args: {
    ...Standard.args,
  },
};

export const MobileExpanded = {
  parameters: {
    chromatic: {
      viewports: [customViewports.small.styles.width.replace(/px$/u, "")],
    },
  },
  globals: {
    viewport: { value: "small" },
  },
  args: {
    ...Standard.args,
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement),
      $module = document.querySelector('[data-module="tna-breadcrumbs"]'),
      $items = args.items.map((item) => canvas.getByText(item.text)),
      $expandButton = document.querySelector(
        ".tna-breadcrumbs__item--expandable button",
      );

    await expect($items[0]).toBeVisible();
    await expect($items[1]).not.toBeVisible();
    await expect($items[2]).not.toBeVisible();
    await expect($items[3]).not.toBeVisible();
    await expect($items[4]).toBeVisible();
    await expect($expandButton).toBeVisible();
    await expect($module).not.toHaveAttribute("tabindex");

    await userEvent.click($expandButton);

    await expect($items[0]).toBeVisible();
    await expect($items[1]).toBeVisible();
    await expect($items[2]).toBeVisible();
    await expect($items[3]).toBeVisible();
    await expect($items[4]).toBeVisible();
    await expect($expandButton).not.toBeVisible();
    await expect($module).toHaveAttribute("tabindex");
    await expect($module.getAttribute("tabindex")).toEqual("0");

    await expect($module).toHaveFocus();

    // Await $module.blur();
    await userEvent.keyboard("{Tab}");
    await expect($module).not.toHaveFocus();
    await expect($module).not.toHaveAttribute("tabindex");
    const $firstLink = await canvas.getByRole("link", {
      name: args.items[0].text,
    });
    await expect($firstLink).toHaveFocus();
    await $firstLink.blur();
  },
};
