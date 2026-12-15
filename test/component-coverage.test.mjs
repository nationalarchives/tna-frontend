import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { JSDOM } from "jsdom";
import { Accordion } from "../src/nationalarchives/components/accordion/accordion.mjs";
import { DateInputProgressive } from "../src/nationalarchives/components/date-input/date-input.mjs";
import { ErrorSummary } from "../src/nationalarchives/components/error-summary/error-summary.mjs";
import { FileInputDroppable } from "../src/nationalarchives/components/file-input/file-input.mjs";
import { Footer } from "../src/nationalarchives/components/footer/footer.mjs";
import { NotificationBanner } from "../src/nationalarchives/components/notification-banner/notification-banner.mjs";
import { SkipLinks } from "../src/nationalarchives/components/skip-links/skip-links.mjs";
import { Tabs } from "../src/nationalarchives/components/tabs/tabs.mjs";
import TextAreaCharacterCount from "../src/nationalarchives/components/textarea/TextAreaCharacterCount.mjs";
import TextAreaItemisedRows from "../src/nationalarchives/components/textarea/TextAreaItemisedRows.mjs";

let dom;

beforeEach(() => {
  dom = new JSDOM("", { url: "https://example.test/" });
  vi.stubGlobal("window", dom.window);
  vi.stubGlobal("document", dom.window.document);
  vi.stubGlobal("navigator", dom.window.navigator);
  vi.stubGlobal("HTMLElement", dom.window.HTMLElement);
  vi.stubGlobal("HTMLInputElement", dom.window.HTMLInputElement);
  vi.stubGlobal("HTMLAnchorElement", dom.window.HTMLAnchorElement);
  vi.stubGlobal("HTMLTextAreaElement", dom.window.HTMLTextAreaElement);
  Object.defineProperty(dom.window.HTMLElement.prototype, "innerText", {
    configurable: true,
    get() {
      return this.textContent;
    },
    set(value) {
      this.textContent = value;
    },
  });
  dom.window.HTMLElement.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  dom.window.close();
});

describe("component fallback and edge paths", () => {
  test("accordion ignores incomplete items and synchronises its toggle", () => {
    document.body.innerHTML = `
      <div>
        <button class="tna-accordion__toggle-all" hidden></button>
        <div class="tna-accordion__item">
          <h2 class="tna-accordion__heading">First section</h2>
          <div class="tna-accordion__body" id="first"></div>
        </div>
      </div>
    `;
    const module = document.body.firstElementChild;
    const accordion = new Accordion(module);
    const item = module.querySelector(".tna-accordion__details");

    accordion.openItem(item);
    expect(module.querySelector(".tna-accordion__toggle-all").textContent).toBe(
      "Hide all sections",
    );
    module.querySelector(".tna-accordion__toggle-all").click();
    expect(module.querySelector(".tna-accordion__toggle-all").textContent).toBe(
      "Show all sections",
    );
    vi.spyOn(
      item.querySelector(".tna-accordion__content"),
      "querySelectorAll",
    ).mockReturnValue(null);
    accordion.openItem(item);

    const incompleteModule = document.createElement("div");
    incompleteModule.innerHTML = '<div class="tna-accordion__item"></div>';
    new Accordion(incompleteModule);
  });

  test("progressive date input handles invalid years and translated months", () => {
    document.body.innerHTML = `
      <div data-month-names="März,April">
        <div class="tna-date-input__item--year"><input value="2024"></div>
        <div class="tna-date-input__item--month" hidden><input value="märz"></div>
        <div class="tna-date-input__item--day" hidden><input></div>
      </div>
    `;
    const module = document.body.firstElementChild;
    const progressive = new DateInputProgressive(module);

    const [year, month, day] = module.querySelectorAll("input");
    expect(month.parentElement.hasAttribute("hidden")).toBe(false);
    expect(day.parentElement.hasAttribute("hidden")).toBe(false);

    year.value = "0";
    year.dispatchEvent(new window.Event("change"));
    expect(month.parentElement.hasAttribute("hidden")).toBe(true);
    expect(day.parentElement.hasAttribute("hidden")).toBe(true);

    year.value = "2024";
    month.value = "not-a-month";
    year.dispatchEvent(new window.Event("change"));
    expect(day.parentElement.hasAttribute("hidden")).toBe(true);

    progressive.$monthWrapper = null;
    progressive.$dayWrapper = null;
    progressive.showMonth();
    progressive.hideMonth();
    progressive.showDay();
    progressive.hideDay();

    class WithoutMonthListener extends DateInputProgressive {
      isValidYear() {
        this.$monthInput = null;
        return false;
      }
    }
    const noMonthListenerModule = module.cloneNode(true);
    noMonthListenerModule.removeAttribute("data-month-names");
    new WithoutMonthListener(noMonthListenerModule);
  });

  test("error summary focuses linked fields and falls back to labels", () => {
    document.body.innerHTML = `
      <div id="summary">
        <a href="#choice">Choice</a>
        <a href="/page">No fragment</a>
        <a href="#missing">Missing field</a>
      </div>
      <fieldset>
        <legend>Choose an option</legend>
        <input id="choice" type="checkbox">
      </fieldset>
      <label for="text-field">Text label</label>
      <input id="text-field">
    `;
    const summary = new ErrorSummary(document.querySelector("#summary"));
    const anchor = document.querySelector('a[href="#choice"]');
    const click = new window.MouseEvent("click", {
      bubbles: true,
      cancelable: true,
    });

    anchor.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(true);
    expect(document.querySelector("legend").scrollIntoView).toHaveBeenCalled();

    expect(
      summary.getAssociatedLegendOrLabel(document.querySelector("#text-field")),
    ).toBe(document.querySelector('label[for="text-field"]'));
    expect(summary.focusTarget(document.createElement("button"))).toBe(false);
    expect(summary.focusTarget(document.querySelector('a[href="/page"]'))).toBe(
      false,
    );
    expect(
      summary.focusTarget(document.querySelector('a[href="#missing"]')),
    ).toBe(false);

    const focusable = document.createElement("button");
    focusable.setAttribute("tabindex", "0");
    vi.spyOn(focusable, "getAttribute").mockReturnValue("0");
    document.body.appendChild(focusable);
    summary.setFocus(focusable);
    focusable.dispatchEvent(new window.Event("focus"));
    focusable.dispatchEvent(new window.Event("blur"));
    expect(focusable.getAttribute("tabindex")).toBe("0");

    const fieldset = document.createElement("fieldset");
    fieldset.innerHTML =
      '<legend>Fallback legend</legend><label for="fallback">Fallback</label><input id="fallback">';
    document.body.appendChild(fieldset);
    const fallbackInput = fieldset.querySelector("input");
    expect(summary.getAssociatedLegendOrLabel(fallbackInput)).toBe(
      fieldset.querySelector("label"),
    );
    vi.spyOn(fallbackInput, "getBoundingClientRect").mockReturnValue({
      top: 10,
      height: 10,
    });
    vi.spyOn(
      fieldset.querySelector("legend"),
      "getBoundingClientRect",
    ).mockReturnValue({ top: 0 });
    expect(summary.getAssociatedLegendOrLabel(fallbackInput)).toBe(
      fieldset.querySelector("legend"),
    );

    const fieldsetWithoutLegend = document.createElement("fieldset");
    fieldsetWithoutLegend.innerHTML =
      '<label for="no-legend">No legend</label><input id="no-legend">';
    document.body.appendChild(fieldsetWithoutLegend);
    expect(
      summary.getAssociatedLegendOrLabel(
        fieldsetWithoutLegend.querySelector("input"),
      ),
    ).toBe(fieldsetWithoutLegend.querySelector("label"));
  });

  test("file input handles non-file drags and localized count fallbacks", () => {
    document.body.innerHTML = `
      <div class="module">
        <div class="tna-form-item__body">
          <input class="tna-file-input" type="file" multiple
            data-selected-messages='{"other":"{count} items"}'>
        </div>
      </div>
    `;
    Object.defineProperty(navigator, "language", {
      configurable: true,
      value: "",
    });
    const input = document.querySelector("input");
    const picker = new FileInputDroppable(document.querySelector(".module"));
    const fireDrag = (dataTransfer) => {
      const event = new window.Event("dragenter");
      Object.defineProperty(event, "dataTransfer", { value: dataTransfer });
      input.dispatchEvent(event);
    };

    picker.showDropTarget({});
    fireDrag({ types: ["text/plain"], items: [] });
    expect(
      picker.$droppableArea.classList.contains(
        "tna-file-input__droppable--over",
      ),
    ).toBe(false);
    fireDrag({ types: [], items: [{}] });
    expect(
      picker.$droppableArea.classList.contains(
        "tna-file-input__droppable--over-multiple",
      ),
    ).toBe(true);

    Object.defineProperty(input, "files", {
      configurable: true,
      value: [{ name: "one.txt" }],
    });
    picker.onChange();
    expect(picker.$pseudoSelectFileText.textContent).toBe("1 items");

    picker.selectedMessages = { one: "{count} single" };
    picker.onChange();
    expect(picker.$pseudoSelectFileText.textContent).toBe("1 single");

    picker.selectedMessages = { one: "", other: "" };
    Object.defineProperty(input, "files", {
      configurable: true,
      value: [{ name: "one.txt" }, { name: "two.txt" }],
    });
    picker.onChange();
    expect(picker.$pseudoSelectFileText.textContent).toBe("2 files selected");

    Object.defineProperty(input, "files", { configurable: true, value: [] });
    picker.onChange();
    expect(picker.$pseudoSelectFileText.textContent).toBe("No files selected");
    picker.showDropTarget({ dataTransfer: { types: [], items: [] } }, false);
  });

  test("notification banner handles missing modules, preferences, and dismissals", () => {
    new NotificationBanner();

    document.body.innerHTML =
      '<div><button class="tna-notification-banner__dismiss"></button></div>';
    new NotificationBanner(document.querySelector("div"));

    document.cookie = `cookie_preferences=${encodeURIComponent(
      JSON.stringify({
        usage: false,
        settings: true,
        marketing: false,
        essential: true,
      }),
    )}`;

    document.body.innerHTML = `
      <div data-cookie-name="custom_dismissals">
        <button class="tna-notification-banner__dismiss" value="notice" hidden></button>
      </div>
    `;
    let module = document.querySelector("div");
    document.cookie = `custom_dismissals=${encodeURIComponent(
      JSON.stringify(["notice"]),
    )}`;
    let banner = new NotificationBanner(module);
    expect(module.hidden).toBe(true);
    expect(banner.dismissedNotifications).toEqual(["notice"]);

    document.cookie = "custom_dismissals=; max-age=-1";
    document.body.innerHTML = `
      <div>
        <button class="tna-notification-banner__dismiss" value="default-notice" hidden></button>
      </div>
    `;
    module = document.querySelector("div");
    banner = new NotificationBanner(module);
    expect(banner.cookieName).toBe("dismissed_notifications");
    expect(banner.dismissedNotifications).toEqual([]);
    expect(module.hidden).toBe(false);
    expect(module.querySelector("button").hidden).toBe(false);
    module.querySelector("button").click();
    expect(module.hidden).toBe(true);
    expect(banner.dismissedNotifications).toEqual(["default-notice"]);

    banner.dismissedNotifications = ["default-notice", "default-notice"];
    banner.handleDismiss();
    expect(banner.dismissedNotifications).toEqual(["default-notice"]);
    banner.hide();
    expect(module.hidden).toBe(true);

    document.body.innerHTML = `
      <div>
        <button class="tna-notification-banner__dismiss" value="deferred-notice" hidden></button>
      </div>
    `;
    module = document.querySelector("div");
    document.cookie = `cookie_preferences=${encodeURIComponent(
      JSON.stringify({
        usage: false,
        settings: false,
        marketing: false,
        essential: true,
      }),
    )}`;
    banner = new NotificationBanner(module);
    banner.cookies.events.trigger("changePreference", { settings: false });
    expect(module.hidden).toBe(false);

    document.body.innerHTML = `
      <div>
        <button class="tna-notification-banner__dismiss" value="enabled-notice" hidden></button>
      </div>
    `;
    module = document.querySelector("div");
    banner = new NotificationBanner(module);
    banner.cookies.events.trigger("changePreference", { settings: true });
    expect(module.hidden).toBe(false);
  });

  test("footer updates theme consent and selects a stored preference", () => {
    document.body.innerHTML = `
      <div class="tna-template"></div>
      <footer class="footer">
        <div class="tna-footer__theme-selector" data-theme-on-load="system">
          <button class="tna-footer__theme-selector-button" value="light"></button>
          <button class="tna-footer__theme-selector-button" value="dark"></button>
        </div>
        <div class="tna-footer__theme-selector-notice" hidden>
          <button class="tna-footer__theme-selector-enable-settings-cookies"></button>
        </div>
      </footer>
    `;
    document.cookie =
      "cookie_preferences=%7B%22usage%22%3Afalse%2C%22settings%22%3Afalse%2C%22marketing%22%3Afalse%2C%22essential%22%3Atrue%7D";
    const module = document.querySelector(".footer");
    const footer = new Footer(module);

    footer.cookies.events.trigger("changePreference", { settings: true });
    expect(footer.$themeSelectorNotice.hasAttribute("hidden")).toBe(true);
    expect(footer.cookies.get("theme")).toBe("system");

    footer.cookies.events.trigger("changePreference", { settings: false });
    expect(footer.$themeSelectorNotice.hasAttribute("hidden")).toBe(false);
    expect(footer.cookies.exists("theme")).toBe(false);

    footer.cookies.set("theme", "dark");
    footer.showThemeSelector();
    expect(
      module.querySelector('[value="dark"]').getAttribute("aria-current"),
    ).toBe("true");
    footer.cookies.events.trigger("changePreference", { usage: true });
    footer.cookies.set("theme", "unknown");
    footer.showThemeSelector();
  });

  test("skip links ignore missing targets and restore temporary focus state", () => {
    document.body.innerHTML = `
      <div>
        <a class="tna-skip-links__link" href="#target">Target</a>
        <a class="tna-skip-links__link" href="#missing">Missing</a>
      </div>
      <main id="target"></main>
    `;
    new SkipLinks(document.querySelector("div"));
    document.querySelector('a[href="#missing"]').click();
    const target = document.querySelector("#target");
    document.querySelector('a[href="#target"]').click();
    expect(target.getAttribute("tabindex")).toBe("-1");
    target.dispatchEvent(new window.Event("blur"));
    expect(target.hasAttribute("tabindex")).toBe(false);
  });

  test("tabs reject mismatched lists", () => {
    document.body.innerHTML = `
      <div>
        <h2 class="tna-tabs__list-heading">Tabs</h2>
        <div class="tna-tabs__list"><button class="tna-tabs__button"></button></div>
      </div>
    `;
    const module = document.body.firstElementChild;
    new Tabs(module);
    expect(module.classList.contains("tna-tabs--interactive")).toBe(false);

    module.innerHTML = `
      <h2 class="tna-tabs__list-heading">Tabs</h2>
      <div class="tna-tabs__list">
        <button id="tab" class="tna-tabs__button" aria-controls="panel"></button>
      </div>
      <div id="panel" class="tna-tabs__item"></div>
    `;
    document.documentElement.dir = "";
    vi.stubGlobal("getComputedStyle", () => ({ direction: "" }));
    const tabs = new Tabs(module);
    expect(tabs.direction).toBe("ltr");
  });

  test("textarea counts cover thresholds, messages, and focus polling", () => {
    document.body.innerHTML = `
      <div>
        <textarea class="tna-textarea" data-max-length="3" data-count-type="words"
          data-count-threshold="50" data-count-messages='{"remaining":{"one":"{count} left"},"tooMany":{"other":"{count} over"}}'></textarea>
        <p class="tna-textarea-count"></p>
        <p class="tna-textarea-count__screen-reader-status"></p>
      </div>
    `;
    const module = document.body.firstElementChild;
    const count = new TextAreaCharacterCount(module, {
      intervalChecker: 5,
      debounceDuration: 5,
    });
    const input = module.querySelector("textarea");

    input.value = "one two three four";
    input.dispatchEvent(new window.Event("input"));
    expect(module.querySelector(".tna-textarea-count").textContent).toBe(
      "1 over",
    );
    expect(input.classList.contains("tna-textarea--error")).toBe(true);

    input.focus();
    count.updateIfValueChanged();
    input.blur();
    expect(count.valueChecker).toBeTruthy();

    input.value = "";
    count.updateIfValueChanged();
    count.updateIfValueChanged();
    expect(
      module.querySelector(".tna-textarea-count").hasAttribute("hidden"),
    ).toBe(true);
    count.valueChecker = null;
    count.handleBlur();

    const basicModule = document.createElement("div");
    basicModule.innerHTML = `
      <textarea class="tna-textarea" data-max-length="4"></textarea>
      <p class="tna-textarea-count"></p>
      <p class="tna-textarea-count__screen-reader-status"></p>
    `;
    Object.defineProperty(navigator, "language", {
      configurable: true,
      value: "",
    });
    const basicCount = new TextAreaCharacterCount(basicModule);
    basicCount.handleBlur();
  });

  test("itemised rows accepts an existing hint and custom count labels", () => {
    document.body.innerHTML = `
      <div>
        <div class="tna-form-item__header">Items</div>
        <p class="tna-form-item__hint">Original hint</p>
        <div class="tna-form-item__body">
          <textarea class="tna-textarea" id="items" data-itemise-rows-labels='{"count":{"one":"{count} entry","other":"{count} entries"}}'>first</textarea>
        </div>
      </div>
    `;
    const module = document.body.firstElementChild;
    Object.defineProperty(navigator, "language", {
      configurable: true,
      value: "",
    });
    const rows = new TextAreaItemisedRows(module);
    expect(module.querySelector(".tna-form-item__hint").textContent).toBe(
      "Enter an item and press enter",
    );
    expect(rows.$formFieldCounter.textContent).toBe("1 entry");

    rows.appendValue("first");
    expect(rows.$formFieldLiveAria.textContent).toBe("'first' already added");
    rows.appendValue("second");
    expect(rows.$formFieldCounter.textContent).toBe("2 entries");
    rows.removeValue("second");
    expect(rows.$formFieldLiveAria.textContent).toBe("'second' removed");
  });
});
