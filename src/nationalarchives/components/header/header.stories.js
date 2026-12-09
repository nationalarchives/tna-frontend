import { expect, userEvent, within } from "storybook/test";

import { renderString } from "../../../../.storybook/nunjucks.js";
import { customViewports } from "../../../../.storybook/viewports";

import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

export default {
  title: "Components/Header",
  argTypes: Object.fromEntries(
    Object.entries({
      logo: { control: "object" },
      topNavigation: { control: "object" },
      menuButtonText: { control: "text" },
      openMenuLabel: { control: "text" },
      closeMenuLabel: { control: "text" },
      navigationAriaLabel: { control: "text" },
      navigationId: { control: "text" },
      navigation: { control: "object" },
      accent: {
        control: "boolean",
      },
      phaseBanner: { control: "object" },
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
    chromatic: { delay: 1000 },
    viewport: {
      options: customViewports,
    },
  },
  render: (params) => renderString(Template, { params }),
};

export const Standard = {
  args: {
    logo: {
      strapline: "Design System",
      href: "#/",
    },
    topNavigation: [
      {
        text: "Top item 1",
        href: "#/top-1",
      },
      {
        text: "Top item 2",
        href: "#/top-2",
        icon: "heart",
      },
    ],
    navigation: [
      {
        text: "Alpha",
        href: "#/alpha",
        selected: true,
      },
      {
        text: "Beta",
        href: "#/beta",
      },
      {
        text: "Gamma",
        href: "#/gamma",
      },
    ],
    classes: "tna-header--demo",
  },
  play: async ({ canvasElement }) => {
    await new Promise((resolve) => setTimeout(resolve, 100));
    const $navigationItems = canvasElement.querySelector(
        `.tna-header__navigation-items`,
      ),
      $navigationToggle = canvasElement.querySelector(
        `.tna-header__navigation-button`,
      );
    await expect($navigationItems).toBeVisible();
    await expect($navigationToggle).not.toBeVisible();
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
    logo: {
      strapline: "Design System",
      href: "#/",
    },
    topNavigation: [
      {
        text: "Top item 1",
        href: "#/top-1",
      },
      {
        text: "Top item 2",
        href: "#/top-2",
        icon: "heart",
      },
    ],
    navigation: [
      {
        text: "Alpha",
        href: "#/alpha",
        selected: true,
      },
      {
        text: "Beta",
        href: "#/beta",
      },
      {
        text: "Gamma",
        href: "#/gamma",
      },
    ],
    exit: {
      text: "Go to the current National Archives website",
      href: "#",
      target: "_blank",
    },
    classes: "tna-header--demo",
  },
  play: async ({ args, canvasElement, step }) => {
    await new Promise((resolve) => setTimeout(resolve, 100));

    const canvas = within(canvasElement),
      $navigationItems = canvasElement.querySelector(
        `.tna-header__navigation-items`,
      ),
      [$linkA, $linkB, $linkC] = args.navigation.map((navigationItem) =>
        canvas.getByText(navigationItem.text),
      ),
      $navigationToggle = canvasElement.querySelector(
        `.tna-header__navigation-button`,
      );

    await step("Initial load", async () => {
      await expect($navigationItems).not.toBeVisible();
      await expect($navigationToggle).toBeVisible();
      await expect($navigationToggle).toHaveAttribute("aria-expanded", "false");
      await expect($linkA).not.toBeVisible();
      await expect($linkB).not.toBeVisible();
      await expect($linkC).not.toBeVisible();
    });

    await step("Open the menu", async () => {
      await userEvent.click($navigationToggle);
      await expect($navigationItems).toBeVisible();
      await expect($navigationToggle).toBeVisible();
      await expect($navigationToggle).toHaveAttribute("aria-expanded", "true");
      await expect($linkA).toBeVisible();
      await expect($linkB).toBeVisible();
      await expect($linkC).toBeVisible();
    });

    await step("Close the menu", async () => {
      await userEvent.click($navigationToggle);
      await expect($navigationItems).not.toBeVisible();
      await expect($navigationToggle).toBeVisible();
      await expect($navigationToggle).toHaveAttribute("aria-expanded", "false");
      await expect($linkA).not.toBeVisible();
      await expect($linkB).not.toBeVisible();
      await expect($linkC).not.toBeVisible();
    });

    await step("Close the menu with Escape key", async () => {
      await userEvent.click($navigationToggle);
      await expect($navigationItems).toBeVisible();
      await userEvent.keyboard("{Escape}");
      await expect($navigationItems).not.toBeVisible();
    });

    await $navigationToggle.blur();
  },
};

export const WithPhaseBanner = {
  args: {
    logo: {
      strapline: "Design System",
      href: "#/",
    },
    topNavigation: [
      {
        text: "Top item 1",
        href: "#/top-1",
      },
      {
        text: "Top item 2",
        href: "#/top-2",
        icon: "heart",
      },
    ],
    navigation: [
      {
        text: "Alpha",
        href: "#/alpha",
        selected: true,
      },
      {
        text: "Beta",
        href: "#/beta",
      },
      {
        text: "Gamma",
        href: "#/gamma",
      },
    ],
    phaseBanner: {
      phase: "beta",
      message: `This is a new service – <a href="#">give us your feedback</a> to help improve it.`,
    },
    classes: "tna-header--demo",
  },
};
