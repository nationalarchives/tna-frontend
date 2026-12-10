import path from "node:path";
import { fileURLToPath } from "node:url";
import { globSync } from "glob";
import { build } from "vite";

const rootDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const outputDirectory = path.join(rootDirectory, "package/nationalarchives");

const entries = [
  {
    entry: "src/nationalarchives/all.mjs",
    fileName: "all.js",
    name: "TNAFrontend",
  },
  {
    entry: "src/nationalarchives/analytics.mjs",
    fileName: "analytics.js",
    name: "TNAFrontendAnalytics",
  },
  {
    entry: "src/nationalarchives/all+analytics.mjs",
    fileName: "all+analytics.js",
    name: "TNAFrontend",
  },
  ...globSync("src/nationalarchives/components/**/*.mjs", {
    cwd: rootDirectory,
  }).map((entry) => {
    const name = path.basename(entry, ".mjs");
    return {
      entry,
      fileName: `components/${name}/${name}.js`,
      name: "TNAFrontend",
    };
  }),
];

for (const { entry, fileName, name } of entries) {
  await build({
    configFile: false,
    root: rootDirectory,
    logLevel: "warn",
    build: {
      emptyOutDir: false,
      lib: {
        entry: path.resolve(rootDirectory, entry),
        name,
        formats: ["iife"],
        fileName: () => fileName,
      },
      outDir: outputDirectory,
      sourcemap: true,
      target: "chrome114",
    },
  });
}
