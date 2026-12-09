import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "vitest";
import { JSDOM } from "jsdom";
import { Breadcrumbs } from "../src/nationalarchives/components/breadcrumbs/breadcrumbs.mjs";
import { DateInputProgressive } from "../src/nationalarchives/components/date-input/date-input.mjs";
import { FileInputDroppable } from "../src/nationalarchives/components/file-input/file-input.mjs";
import { Gallery } from "../src/nationalarchives/components/gallery/gallery.mjs";
import { GlobalHeader } from "../src/nationalarchives/components/global-header/global-header.mjs";
import { Header } from "../src/nationalarchives/components/header/header.mjs";
import { TextInputPassword } from "../src/nationalarchives/components/text-input/text-input.mjs";
import TextAreaCharacterCount from "../src/nationalarchives/components/textarea/TextAreaCharacterCount.mjs";
import TextAreaItemisedRows from "../src/nationalarchives/components/textarea/TextAreaItemisedRows.mjs";

function fixture(component, name) {
  const data = JSON.parse(
    fs.readFileSync(
      new URL(
        `../src/nationalarchives/components/${component}/fixtures.json`,
        import.meta.url,
      ),
      "utf8",
    ),
  );
  return data.fixtures.find((item) => item.name === name).html;
}

function withDocument(html, callback) {
  const dom = new JSDOM(html);
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  try {
    callback(dom.window.document);
  } finally {
    globalThis.window = originalWindow;
    globalThis.document = originalDocument;
    dom.window.close();
  }
}

for (const [component, Class, fixtureName] of [
  ["header", Header, "with translated menu labels"],
  ["global-header", GlobalHeader, "with translated navigation labels"],
]) {
  test(`${component} uses translated titles as the menu opens and closes`, () => {
    withDocument(fixture(component, fixtureName), (document) => {
      window.matchMedia = () => ({ matches: true, addEventListener() {} });
      const root = document.querySelector("header");
      const button = root.querySelector("button");
      new Class(root);
      assert.equal(button.title, "Ouvrir le menu");
      button.click();
      assert.equal(button.title, "Fermer le menu");
      button.click();
      assert.equal(button.title, "Ouvrir le menu");
    });
  });
}

test("breadcrumbs render the translated expand label as text", () => {
  withDocument(
    fixture("breadcrumbs", "with translated expand label"),
    (document) => {
      const root = document.querySelector("nav");
      new Breadcrumbs(root);
      const button = root.querySelector("button");
      assert.equal(button.textContent, "Afficher le chemin\u2026");
    },
  );
});

test("footer notice keeps its controls and escapes translated text", () => {
  withDocument(
    fixture("footer", "with translated legal and theme notice"),
    (document) => {
      const notice = document.querySelector(
        ".tna-footer__theme-selector-notice",
      );
      assert.equal(notice.querySelector("a").textContent, "vos <preferences>");
      assert.equal(notice.querySelector("a").getAttribute("href"), "/cookies");
      assert.equal(
        notice.querySelector("button").textContent,
        "activer les cookies",
      );
      assert.equal(notice.querySelectorAll("preferences").length, 0);
    },
  );
});

test("gallery announcements use the translated count for the current image", () => {
  withDocument(
    fixture("gallery", "with translated navigation and image count"),
    (document) => {
      const root = document.querySelector("section");
      new Gallery(root);
      const liveRegion = root.querySelector('[aria-live="polite"]');
      assert.equal(liveRegion.textContent, "Sur 2, image 1");
      root.querySelector(".tna-gallery__navigation-next").click();
      assert.equal(liveRegion.textContent, "Sur 2, image 2");
    },
  );
});

test("file input uses translated drop and selected-file labels", () => {
  withDocument(
    fixture("file-input", "with translated drag and drop labels"),
    (document) => {
      const root = document.querySelector('[data-module="tna-file-input"]');
      const input = root.querySelector("input");
      new FileInputDroppable(root);
      const dropZone = root.querySelector(".tna-file-input__droppable");
      const status = root.querySelector(".tna-file-input__droppable-status");
      assert.equal(status.textContent, "Aucun fichier selectionne");
      assert.equal(dropZone.dataset.dropFileHere, "Deposer le fichier ici");
      assert.equal(dropZone.dataset.dropFilesHere, "Deposer les fichiers ici");
      Object.defineProperty(input, "files", {
        configurable: true,
        value: [{ name: "one" }],
      });

      input.dispatchEvent(new window.Event("change"));
      assert.equal(status.textContent, "1 fichier selectionne");
      Object.defineProperty(input, "files", {
        configurable: true,
        value: [{ name: "one" }, { name: "two" }],
      });
      input.dispatchEvent(new window.Event("change"));
      assert.equal(status.textContent, "2 fichiers selectionnes");
    },
  );
});

test("file selection supports languages with more than two plural forms", () => {
  withDocument(
    fixture("file-input", "with plural-category selected labels"),
    (document) => {
      document.documentElement.lang = "ru";
      const root = document.querySelector('[data-module="tna-file-input"]');
      const input = root.querySelector("input");
      new FileInputDroppable(root);
      const status = root.querySelector(".tna-file-input__droppable-status");
      for (const [count, expected] of [
        [1, "1 one"],
        [2, "2 few"],
        [5, "5 many"],
      ]) {
        Object.defineProperty(input, "files", {
          configurable: true,
          value: Array.from({ length: count }, () => ({ name: "file" })),
        });
        input.dispatchEvent(new window.Event("change"));
        assert.equal(status.textContent, expected);
      }
    },
  );
});

test("password toggle uses translated labels for both states", () => {
  withDocument(
    fixture("text-input", "password with translated toggle labels"),
    (document) => {
      const root = document.querySelector(
        '[data-module="tna-text-input-password"]',
      );
      new TextInputPassword(root);
      const button = root.querySelector("button");
      assert.equal(button.textContent, "Afficher le mot de passe");
      assert.equal(
        button.getAttribute("aria-label"),
        "Afficher le mot de passe",
      );
      button.click();
      assert.equal(button.textContent, "Masquer le mot de passe");
      assert.equal(button.title, "Masquer le mot de passe");
      button.click();
      assert.equal(button.title, "Afficher le mot de passe");
    },
  );
});

test("character count uses locale-specific plural messages", () => {
  withDocument(
    fixture("textarea", "with translated count messages"),
    (document) => {
      document.documentElement.lang = "fr";
      const root = document.querySelector(
        '[data-module="tna-textarea-character-count"]',
      );
      const textarea = root.querySelector("textarea");
      const count = root.querySelector(".tna-textarea-count");
      assert.equal(count.textContent, "Maximum : 2");
      const component = new TextAreaCharacterCount(root);
      assert.equal(count.innerText, "2 caracteres restants");
      textarea.value = "a";
      component.updateVisualCharacterCount();
      assert.equal(count.innerText, "1 caractere restant");
      textarea.value = "abcd";
      component.updateVisualCharacterCount();
      assert.equal(count.innerText, "2 caracteres en trop");
      textarea.value = "abc";
      component.updateVisualCharacterCount();
      assert.equal(count.innerText, "1 caractere en trop");
    },
  );
});

test("progressive dates accept translated and existing month names", () => {
  withDocument(
    fixture("date-input", "progressive with translated month names"),
    (document) => {
      const root = document.querySelector(".tna-date-input");
      const component = new DateInputProgressive(root);
      root.querySelector("#date-year").value = "2024";
      const month = root.querySelector("#date-month");
      const day = root.querySelector(".tna-date-input__item--day");
      month.value = "JANVIER";
      component.update();
      assert.equal(day.hidden, false);
      month.value = "February";
      component.update();
      assert.equal(day.hidden, false);
      month.value = "unknown";
      component.update();
      assert.equal(day.hidden, true);
    },
  );
});

test("itemised rows use translated labels and announcements", () => {
  withDocument(
    fixture("textarea", "with translated itemised row labels"),
    (document) => {
      document.documentElement.lang = "fr";
      const originalTextAreaElement = globalThis.HTMLTextAreaElement;
      globalThis.HTMLTextAreaElement = window.HTMLTextAreaElement;
      try {
        const root = document.querySelector(
          '[data-module="tna-textarea-itemised-rows"]',
        );
        root.querySelector(".tna-form-item__header").innerText = "Elements";
        const component = new TextAreaItemisedRows(root);
        const addButton = root.querySelector("button");
        assert.equal(addButton.innerText, "Ajouter");
        assert.equal(
          addButton.getAttribute("aria-label"),
          "Ajouter a Elements",
        );
        component.appendValue("");
        assert.equal(
          component.$formFieldLiveAria.innerText,
          "Saisissez une valeur",
        );
        component.appendValue("Alpha");
        assert.equal(component.$formFieldLiveAria.innerText, "Alpha ajoute");
        assert.equal(component.$formFieldCounter.innerText, "1 element ajoute");
        assert.equal(
          root.querySelector(".tna-compound-filters__link").innerText,
          "Supprimer Alpha",
        );
        component.appendValue("Alpha");
        assert.equal(
          component.$formFieldLiveAria.innerText,
          "Alpha existe deja",
        );
        component.appendValue("Beta");
        assert.equal(
          component.$formFieldCounter.innerText,
          "2 elements ajoutes",
        );
        component.removeValue("Alpha");
        assert.equal(component.$formFieldLiveAria.innerText, "Alpha supprime");
      } finally {
        globalThis.HTMLTextAreaElement = originalTextAreaElement;
      }
    },
  );
});
