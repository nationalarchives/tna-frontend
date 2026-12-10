import { expect, userEvent, within } from "storybook/test";

import { renderString } from "../../../../.storybook/nunjucks.js";
import { customViewports } from "../../../../.storybook/viewports";

import { GlobalHeader } from "./global-header.mjs";
import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

export default {
  title: "Components/Global header",
  excludeStories: ["LegacyMediaQueryListener"],
  argTypes: Object.fromEntries(
    Object.entries({
      defaultContent: { control: "boolean" },
      defaultContentBaseURL: { control: "text" },
      logo: { control: "object" },
      topNavigation: { control: "object" },
      navigation: { control: "object" },
      menuButtonText: { control: "text" },
      openMenuLabel: { control: "text" },
      closeMenuLabel: { control: "text" },
      navigationAriaLabel: { control: "text" },
      topNavigationAriaLabel: { control: "text" },
      navigationId: { control: "text" },
      topNavigationId: { control: "text" },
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
    defaultContent: true,
    defaultContentBaseURL: "#",
    classes: "tna-global-header--demo",
  },
  play: async ({ canvasElement }) => {
    await new Promise((resolve) => setTimeout(resolve, 100));

    const $navigationItems = canvasElement.querySelector(
        `.tna-global-header__navigation`,
      ),
      $navigationToggle = canvasElement.querySelector(
        `.tna-global-header__navigation-button`,
      );

    await expect($navigationItems).toBeVisible();
    await expect($navigationToggle).not.toBeVisible();
  },
};

export const Medium = {
  parameters: {
    chromatic: {
      viewports: [customViewports.medium.styles.width.replace(/px$/u, "")],
    },
  },
  globals: {
    viewport: { value: "medium" },
  },
  args: {
    defaultContent: true,
    defaultContentBaseURL: "#",
    classes: "tna-global-header--demo",
  },
  play: async ({ canvasElement }) => {
    await new Promise((resolve) => setTimeout(resolve, 100));

    const $navigationItems = canvasElement.querySelector(
        `.tna-global-header__navigation`,
      ),
      $navigationToggle = canvasElement.querySelector(
        `.tna-global-header__navigation-button`,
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
    defaultContent: true,
    defaultContentBaseURL: "#",
    classes: "tna-global-header--demo",
  },
  play: async ({ canvasElement, step }) => {
    await new Promise((resolve) => setTimeout(resolve, 100));

    const canvas = within(canvasElement),
      $navigationItems = canvasElement.querySelector(
        `.tna-global-header__navigation`,
      ),
      [$linkA, $linkB, $linkC] = [
        "Visit",
        "Explore the collection",
        "Education",
      ].map((navigationItemText) => canvas.getByText(navigationItemText)),
      $navigationToggle = canvasElement.querySelector(
        `.tna-global-header__navigation-button`,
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
      await userEvent.keyboard("x");
      await expect($navigationItems).toBeVisible();
      await userEvent.keyboard("{Escape}");
      await expect($navigationItems).not.toBeVisible();
      await userEvent.keyboard("{Escape}");
      await expect($navigationItems).not.toBeVisible();
    });

    await $navigationToggle.blur();
  },
};

export const WithPhaseBanner = {
  args: {
    defaultContent: true,
    defaultContentBaseURL: "#",
    phaseBanner: {
      phase: "beta",
      message: `This is a new service – <a href="#">give us your feedback</a> to help improve it.`,
    },
    classes: "tna-global-header--demo",
  },
};

export const TopNavigationOnly = {
  globals: {
    viewport: { value: "small" },
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  args: {
    logo: {
      href: "#/",
      title: "The National Archives",
    },
    navigation: [],
    topNavigation: [
      {
        text: "Search",
        href: "#search",
      },
    ],
    openMenuLabel: "Open top navigation",
    closeMenuLabel: "Close top navigation",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      navigation = canvasElement.querySelector(
        ".tna-global-header__top-navigation-wrapper",
      ),
      toggle = canvas.getByRole("button");

    await expect(navigation).not.toBeVisible();
    await expect(toggle).toHaveAttribute("title", "Open top navigation");

    await userEvent.click(toggle);
    await expect(navigation).toBeVisible();
    await expect(toggle).toHaveAttribute("title", "Close top navigation");

    await userEvent.click(toggle);
    await expect(navigation).not.toBeVisible();
    await expect(toggle).toHaveAttribute("title", "Open top navigation");
  },
};

export const NavigationOnly = {
  globals: {
    viewport: { value: "small" },
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  args: {
    logo: {
      href: "#/",
      title: "The National Archives",
    },
    navigation: [
      {
        text: "Visit",
        href: "#visit",
      },
    ],
    topNavigation: [],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      navigation = canvasElement.querySelector(
        ".tna-global-header__navigation-wrapper",
      ),
      toggle = canvas.getByRole("button");

    await expect(navigation).not.toBeVisible();
    await userEvent.click(toggle);
    await expect(navigation).toBeVisible();
    await userEvent.click(toggle);
    await expect(navigation).not.toBeVisible();
  },
};

export const LegacyMediaQueryListener = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: () =>
    `<header class="tna-global-header">
      <button class="tna-global-header__navigation-button" type="button" hidden></button>
      <nav class="tna-global-header__navigation-wrapper">
        <a href="#" tabindex="0">Visit</a>
      </nav>
    </header>`,
  play: async ({ canvasElement }) => {
    const matchMediaDescriptor = Object.getOwnPropertyDescriptor(
        window,
        "matchMedia",
      ),
      module = canvasElement.querySelector(".tna-global-header");
    let mediaQueryListener = null;
    const mediaQuery = {
      matches: true,
      addListener(listener) {
        mediaQueryListener = listener;
      },
    };

    try {
      Object.defineProperty(window, "matchMedia", {
        configurable: true,
        value: () => mediaQuery,
      });
      const globalHeader = new GlobalHeader(module);
      await expect(globalHeader.menuOpened).toBe(false);

      const navigation = module.querySelector(
          ".tna-global-header__navigation-wrapper",
        ),
        toggle = module.querySelector(".tna-global-header__navigation-button"),
        link = navigation.querySelector("a");

      await expect(navigation).not.toBeVisible();
      await expect(link).toHaveAttribute("tabindex", "-1");

      mediaQuery.matches = false;
      await expect(mediaQueryListener).toBeTypeOf("function");
      mediaQueryListener();
      await expect(navigation).toBeVisible();
      await expect(link).toHaveAttribute("tabindex", "0");

      mediaQuery.matches = true;
      await userEvent.click(toggle);
      await expect(navigation).toBeVisible();
      await expect(toggle).toHaveAttribute("aria-expanded", "true");
    } finally {
      if (matchMediaDescriptor) {
        Object.defineProperty(window, "matchMedia", matchMediaDescriptor);
      } else {
        Reflect.deleteProperty(window, "matchMedia");
      }
    }

    const headerWithoutModule = new GlobalHeader(null);
    await expect(headerWithoutModule.$module).toBeNull();
  },
};
