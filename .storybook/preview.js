import "../src/nationalarchives/all.scss";
import "../src/nationalarchives/font-awesome.scss";
import "../node_modules/@fortawesome/fontawesome-free/webfonts/fa-solid-900.woff2";
import "./storybook.scss";
import { a11yConfig } from "./storybook-config";
import { customViewports } from "./viewports";
import Cookies from "@nationalarchives/cookies/src/index.js";
import { initAll } from "../src/nationalarchives/all.mjs";
import Prism from "prismjs";
import {
  AccordionClickMonitor,
  AnalyticsLifecycleManager,
  DebuggingReporter,
} from "@nationalarchives/analytics";

// For cookie banner tests
window.global = window;

document.documentElement.classList.add("tna-storybook");

export const mount = (context) => async () => {
  const previousChild = context.canvasElement.firstChild;
  await context.renderToCanvas();

  if (context.canvasElement.firstChild !== previousChild) {
    initAll({ scope: context.canvasElement });
    context.canvasElement
      .querySelectorAll('.tna-code-block > pre > code[class*="language-"]')
      .forEach(($block) => Prism.highlightElement($block));
  }

  return context.canvas;
};

export const parameters = {
  actions: {},
  viewport: { options: customViewports },
  options: { showPanel: true },
  a11y: {
    config: a11yConfig,
    test: "error",
  },
  backgrounds: {
    grid: {
      cellSize: 16,
      cellAmount: 4,
    },
    options: {},
  },
  controls: {
    expanded: true,
  },
};

export const decorators = [
  (Story, ctx) => {
    const cookies = new Cookies({ secure: false });
    console.log(cookies.all);
    cookies.deleteAll();
    console.log(cookies.all);
    cookies.init();
    console.log(cookies.all);
    cookies.enablePreference("usage");
    console.log(cookies.all);

  window.ANALYTICS_DEBUG = true;
  const analyticsLifecycleManager = new AnalyticsLifecycleManager({
    cookies: new Cookies({ secure: false }),
    reporters: [new DebuggingReporter()],
    monitors: [new AccordionClickMonitor()],
  });
  console.log(analyticsLifecycleManager);

    return Story();
  },
];

