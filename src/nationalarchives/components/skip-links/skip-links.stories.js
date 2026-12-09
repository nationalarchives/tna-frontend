import { expect, userEvent, within } from "storybook/test";

import { renderInlineString } from "../../../../.storybook/nunjucks.js";

import macroOptions from "./macro-options.json";
import Template from "./template.njk?raw";

export default {
  title: "Components/Skip links",
  argTypes: Object.fromEntries(
    Object.entries({
      text: { control: "text" },
      href: { control: "text" },
      items: { control: "object" },
      ariaLabel: { control: "text" },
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
  render: (
    params,
  ) => `<div class="tna-template tna-template--blue-accent tna-template--light-theme">
  <div class="tna-template__body">
    <p>To view the skip link component tab to this example, or click inside this example and press tab.</p>
    ${renderInlineString(Template, {
      params,
    })}
    <main class="tna-main" id="main-content">
      <h1>Main content</h1>
    </main>
    <div id="results" tabindex="-1"></div>
    <div id="filters" tabindex="0"></div>
</div>`,
};

export const Standard = {
  args: {},
};

export const WithoutLinks = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: () =>
    `<nav class="tna-skip-links" aria-label="Skip links" data-module="tna-skip-links">
      <ul class="tna-skip-links__list"></ul>
    </nav>`,
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll(".tna-skip-links__link"),
    ).toHaveLength(0);
  },
};

export const Multiple = {
  args: {
    text: "Skip to main content",
    href: "main-content",
    items: [
      { text: "Skip to results", href: "results" },
      { text: "Skip to filters", href: "filters" },
    ],
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement),
      $SkipLinks = canvas.getByText(args.text),
      $linkedElement = document.getElementById(args.href),
      $secondSkipLinks = canvas.getByText(args.items[0].text),
      $secondLinkedElement = document.getElementById(args.items[0].href),
      $thirdSkipLinks = canvas.getByText(args.items[1].text),
      $thirdLinkedElement = document.getElementById(args.items[1].href);

    await expect($SkipLinks).not.toHaveFocus();
    await expect($linkedElement).not.toHaveFocus();
    await expect($linkedElement).not.toHaveAttribute("tabindex");

    await userEvent.keyboard("[Tab]");
    await expect($SkipLinks).toHaveFocus();

    const url = window.location.href;
    $SkipLinks.addEventListener("click", (event) => event.preventDefault(), {
      once: true,
    });
    await userEvent.click($SkipLinks);
    await expect(window.location.href).toBe(url);
    await expect($linkedElement).toHaveFocus();
    await expect($linkedElement).toHaveAttribute("tabindex");

    await userEvent.keyboard("[Tab]");
    await expect($linkedElement).not.toHaveFocus();
    await expect($linkedElement).not.toHaveAttribute("tabindex");

    await expect($secondLinkedElement).toHaveAttribute("tabindex", "-1");
    await expect($thirdLinkedElement).toHaveAttribute("tabindex", "0");

    await userEvent.keyboard("[Shift][Tab]");
    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[Tab]");
    await expect($secondSkipLinks).toHaveFocus();
    $secondSkipLinks.addEventListener(
      "click",
      (event) => event.preventDefault(),
      {
        once: true,
      },
    );
    await userEvent.click($secondSkipLinks);
    await expect(window.location.href).toBe(url);
    await expect($secondLinkedElement).toHaveFocus();
    await expect($secondLinkedElement).toHaveAttribute("tabindex", "-1");
    await userEvent.keyboard("[Tab]");
    await expect($secondLinkedElement).not.toHaveFocus();
    await expect($secondLinkedElement).toHaveAttribute("tabindex", "-1");

    await userEvent.keyboard("[Shift][Tab]");
    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[Tab]");
    await userEvent.keyboard("[Tab]");
    await expect($thirdSkipLinks).toHaveFocus();
    $thirdSkipLinks.addEventListener(
      "click",
      (event) => event.preventDefault(),
      {
        once: true,
      },
    );
    await userEvent.click($thirdSkipLinks);
    await expect(window.location.href).toBe(url);
    await expect($thirdLinkedElement).toHaveFocus();
    await expect($thirdLinkedElement).toHaveAttribute("tabindex", "0");
    await userEvent.keyboard("[Tab]");
    await expect($thirdLinkedElement).not.toHaveFocus();
    await expect($thirdLinkedElement).toHaveAttribute("tabindex", "0");
  },
};
