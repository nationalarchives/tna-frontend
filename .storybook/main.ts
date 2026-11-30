import { viteStaticCopy } from "vite-plugin-static-copy";

export default {
  framework: {
    name: "@storybook/html-vite",
    options: {},
  },
  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx)",
    "../test/**/*.stories.js",
  ],
  core: {
    builder: "@storybook/builder-vite",
    allowedHosts: ["localhost"],
  },
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-styling-webpack",
    "@storybook/addon-vitest",
  ],
  staticDirs: ["../src/nationalarchives/assets"],
  async viteFinal(config: any) {
    const { mergeConfig } = await import("vite");

    return mergeConfig(config, {
      plugins: [
        viteStaticCopy({
          targets: [
            {
              src: "node_modules/@fortawesome/fontawesome-free/webfonts/*.woff2",
              dest: "fonts",
              rename: { stripBase: 4 },
            },
            {
              src: "src/nationalarchives/**/*.njk",
              dest: ".",
              rename: { stripBase: 1 },
            },
          ],
        }),
      ],
    });
  },
};
