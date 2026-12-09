import assert from "node:assert/strict";
import { test } from "vitest";
import { JSDOM } from "jsdom";
import { CodeBlock } from "../src/nationalarchives/components/code-block/code-block.mjs";

test("copy feedback uses the translated label and resets on blur", async () => {
  const dom = new JSDOM(
    '<div data-copied-label="Code copie"><button class="tna-code-block__copy" hidden></button><pre><code>example</code></pre></div>',
  );
  const originalNavigator = globalThis.navigator;
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    value: { clipboard: { writeText: async () => {} } },
  });
  try {
    const root = dom.window.document.querySelector("div");
    const button = root.querySelector("button");
    button.innerText = "Copier";
    new CodeBlock(root);
    button.click();
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.equal(button.innerText, "Code copie");
    button.dispatchEvent(new dom.window.Event("blur"));
    assert.equal(button.innerText, "Copier");
  } finally {
    Object.defineProperty(globalThis, "navigator", {
      configurable: true,
      value: originalNavigator,
    });
    dom.window.close();
  }
});
