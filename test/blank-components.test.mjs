import { afterEach, beforeEach, test, vi } from "vitest";
import { JSDOM } from "jsdom";
import { Accordion } from "../src/nationalarchives/components/accordion/accordion.mjs";
import { Breadcrumbs } from "../src/nationalarchives/components/breadcrumbs/breadcrumbs.mjs";
import { CodeBlock } from "../src/nationalarchives/components/code-block/code-block.mjs";
import { CookieBanner } from "../src/nationalarchives/components/cookie-banner/cookie-banner.mjs";
import { DateInputProgressive } from "../src/nationalarchives/components/date-input/date-input.mjs";
import { ErrorSummary } from "../src/nationalarchives/components/error-summary/error-summary.mjs";
import { FileInputDroppable } from "../src/nationalarchives/components/file-input/file-input.mjs";
import { Footer } from "../src/nationalarchives/components/footer/footer.mjs";
import { Gallery } from "../src/nationalarchives/components/gallery/gallery.mjs";
import { GlobalHeader } from "../src/nationalarchives/components/global-header/global-header.mjs";
import { Header } from "../src/nationalarchives/components/header/header.mjs";
import { Picture } from "../src/nationalarchives/components/picture/picture.mjs";
import { Sidebar } from "../src/nationalarchives/components/sidebar/sidebar.mjs";
import { SkipLinks } from "../src/nationalarchives/components/skip-links/skip-links.mjs";
import { Tabs } from "../src/nationalarchives/components/tabs/tabs.mjs";
import { TextInputPassword } from "../src/nationalarchives/components/text-input/text-input.mjs";
import { TextAreaItemisedRows } from "../src/nationalarchives/components/textarea/textarea.mjs";

let dom;
beforeEach(() => {
  dom = new JSDOM("");
  dom.window.matchMedia = () => ({ matches: false });
  vi.stubGlobal("window", dom.window);
  vi.stubGlobal("document", dom.window.document);
});
afterEach(() => {
  vi.unstubAllGlobals();
  dom.window.close();
});

for (const Component of [
  Accordion,
  Breadcrumbs,
  CodeBlock,
  CookieBanner,
  DateInputProgressive,
  ErrorSummary,
  FileInputDroppable,
  Footer,
  Gallery,
  GlobalHeader,
  Header,
  Picture,
  Sidebar,
  SkipLinks,
  Tabs,
  TextInputPassword,
  TextAreaItemisedRows,
]) {
  test(`${Component.name} can be initialised without a module`, () => {
    new Component();
  });
}

test("itemised rows accepts an empty enhanced hint without a module", () => {
  new TextAreaItemisedRows(null, { enhancedHint: "" });
});
