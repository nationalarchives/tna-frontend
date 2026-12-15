import Cookies from "@nationalarchives/cookies/src/index.js";
import nunjucks from "nunjucks";
import { expect, userEvent, within } from "storybook/test";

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
      html: { control: "text" },
      level: {
        control: "inline-radio",
        options: ["[none]", "low", "medium", "high"],
      },
      dismiss: { control: "object" },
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
    id: "notification-1",
    heading: "Notification",
    headingLevel: 2,
    text: "Your changes have been saved.",
  },
};

export const Dismissible = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  args: {
    id: "notification-2",
    heading: "Notification",
    headingLevel: 2,
    text: "Your changes have been saved.",
    dismiss: {
      notificationId: "1",
    },
  },
  decorators: [
    (Story) => {
      document.cookie =
        /* eslint-disable-next-line no-secrets/no-secrets */
        "cookie_preferences=%7B%22usage%22%3Afalse%2C%22settings%22%3Afalse%2C%22marketing%22%3Afalse%2C%22essential%22%3Atrue%7D";
      document.cookie = "cookie_preferences_set=true";
      return Story();
    },
  ],
  play: async ({ canvasElement, step, args }) => {
    const canvas = within(canvasElement),
      $notificationBanner = canvas.getByRole("region", {
        name: "Notification",
      }),
      $dismissButton = canvas.getByText("Dismiss notification");

    const cookies = new Cookies({ secure: false });

    await step("Check initial cookie state", async () => {
      await expect(cookies.preference("settings")).toEqual(false);
      await expect(cookies.exists("dismissed_notifications")).toEqual(false);
      await expect($notificationBanner).toBeVisible();
      await expect($dismissButton).not.toBeVisible();
    });

    await step("Enable settings preference", async () => {
      cookies.enablePreference("settings");
      await expect(cookies.preference("settings")).toEqual(true);
      await expect($dismissButton).toBeVisible();
    });

    await step("Dismiss notification", async () => {
      await userEvent.click($dismissButton);
      await expect($notificationBanner).not.toBeVisible();
      await expect($dismissButton).not.toBeVisible();
      await expect(cookies.exists("dismissed_notifications")).toEqual(true);
      await expect(
        JSON.parse(cookies.get("dismissed_notifications")),
      ).toContain(args.dismiss.notificationId);
    });
  },
};

export const Dismissed = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  args: {
    id: "notification-3",
    heading: "Notification",
    headingLevel: 2,
    text: "Your changes have been saved.",
    dismiss: {
      notificationId: "2",
      cookieName: "no_show_notifications",
    },
  },
  decorators: [
    (Story) => {
      document.cookie =
        /* eslint-disable-next-line no-secrets/no-secrets */
        "cookie_preferences=%7B%22usage%22%3Afalse%2C%22settings%22%3Atrue%2C%22marketing%22%3Afalse%2C%22essential%22%3Atrue%7D";
      document.cookie = "cookie_preferences_set=true";
      document.cookie = "no_show_notifications=%5B%222%22%5D";
      return Story();
    },
  ],
  play: async ({ canvasElement }) => {
    const $notificationBanner = canvasElement.querySelector(
      ".tna-notification-banner",
    );

    await expect($notificationBanner).not.toBeVisible();
  },
};
