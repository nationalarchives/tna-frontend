import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

const dirname =
  typeof import.meta.dirname !== "undefined"
    ? import.meta.dirname
    : path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  test: {
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({ contextOptions: { timezoneId: "UTC" } }),
      instances: [{ browser: "chromium" }],
      screenshotFailures: false,
    },
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          browser: { enabled: false },
          include: ["test/**/*.test.mjs"],
        },
      },
      {
        extends: true,
        plugins: [
          storybookTest({ configDir: path.join(dirname, ".storybook") }),
        ],
        test: {
          name: "storybook",
        },
      },
    ],
    coverage: {
      enabled: true,
      provider: "v8",
      reportOnFailure: true,
      reporter: ["text", "html", "clover", "json", "json-summary"],
      include: ["src/**/*.js", "src/**/*.mjs"],
      exclude: ["**/analytics.js", "**/*.json"],
    },
  },
});
