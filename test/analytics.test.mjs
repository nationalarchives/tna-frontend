import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { JSDOM } from "jsdom";
import { valueGetters } from "../src/nationalarchives/lib/analytics-helpers.mjs";

let dom;
let EventTracker;
let GA4;
let helpers;
beforeEach(async () => {
  dom = new JSDOM("", { url: "https://example.test/" });
  vi.stubGlobal("window", dom.window);
  vi.stubGlobal("document", dom.window.document);
  vi.stubGlobal("navigator", dom.window.navigator);
  vi.spyOn(document.head, "appendChild").mockImplementation((node) => node);
  ({ EventTracker, GA4, helpers } =
    await import("../src/nationalarchives/analytics.mjs"));
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  dom.window.close();
});

describe("initialisation", () => {
  test("EventTracker", async () => {
    const eventTracker = new EventTracker();

    expect(eventTracker).toBeTruthy();
    expect(eventTracker.start).toBeTruthy();
    expect(eventTracker.events).toBeTruthy();
  });

  test("GA4", async () => {
    document.cookie =
      "cookie_preferences=%7B%22usage%22%3Atrue%2C%22settings%22%3Atrue%2C%22essential%22%3Atrue%7D";

    expect(window.dataLayer).toEqual(undefined);

    const id = "example";
    const ga4 = new GA4({ id });

    expect(ga4.gTagId).toEqual(id);
    expect(window.dataLayer).toBeTruthy();
    expect(window.dataLayer).toHaveLength(1);
    expect(window.dataLayer[0]).toHaveProperty("event", "gtm.js");
    expect(window.dataLayer[0]).toHaveProperty(["gtm.start"]);
    expect(window.dataLayer[0]["gtm.start"]).toBeTruthy();
    const firstScript = document.querySelector("script");
    const insertScript = firstScript
      ? firstScript.parentNode.insertBefore
      : document.head.appendChild;
    expect(insertScript).toHaveBeenCalledTimes(1);
    expect(insertScript.mock.calls[0][0].getAttribute("src")).toEqual(
      `https://www.googletagmanager.com/gtm.js?id=${ga4.gTagId}&l=dataLayer`,
    );
  });

  test("GA4 without adding tracking code", async () => {
    document.cookie =
      "cookie_preferences=%7B%22usage%22%3Atrue%2C%22settings%22%3Atrue%2C%22essential%22%3Atrue%7D";

    const firstScript = document.querySelector("script");
    const insertScript = firstScript
      ? firstScript.parentNode.insertBefore
      : document.head.appendChild;
    insertScript.mockClear();
    const id = "example";
    new GA4({ id, addTrackingCode: false });

    expect(insertScript).not.toHaveBeenCalled();
  });
});

describe("with consent", () => {
  let ga4;
  let $container;
  let $heading;
  let $targetEl1;
  let $targetEl2;

  beforeEach(() => {
    window.dataLayer = [];
    document.cookie =
      "cookie_preferences=%7B%22usage%22%3Atrue%2C%22settings%22%3Atrue%2C%22essential%22%3Atrue%7D";
    window.TNAFrontendAnalyticsGA4 = null;

    ga4 = new GA4({ id: "example", initAll: false });

    $container = document.createElement("div");
    $heading = document.createElement("h3");
    $targetEl1 = document.createElement("button");
    $targetEl2 = document.createElement("button");

    $container.classList.add("container-el");
    $container.id = "analytics-test-fixture";
    ga4.document = $container;

    $heading.innerText = "Heading";

    $targetEl1.classList.add("target-el-1");
    $targetEl1.innerText = "Target 1";
    $targetEl1.setAttribute("aria-expanded", true);

    $targetEl2.classList.add("target-el-1");
    $targetEl2.innerText = "Target 2";
    $targetEl2.setAttribute("aria-expanded", false);

    $container.appendChild($heading);
    $container.appendChild($targetEl1);
    $container.appendChild($targetEl2);
    document.body.appendChild($container);
  });

  test("Add a listener by class", async () => {
    const prefix = ga4.prefix;
    const area = "test";
    const eventName = "button.click";
    const scope = ".target-el-1";

    ga4.addListeners(scope, area, [{ eventName, on: "click" }]);

    expect(window.dataLayer.length).toEqual(1);

    $targetEl1.click();
    expect(window.dataLayer.length).toEqual(2);

    const lastEvent = window.dataLayer[window.dataLayer.length - 1];
    expect(lastEvent).toHaveProperty("event", `${prefix}.${area}.${eventName}`);
    expect(lastEvent).toHaveProperty([`${prefix}.event.areaName`], area);
    expect(lastEvent).toHaveProperty([`${prefix}.event.group`], null);
    expect(lastEvent).toHaveProperty([`${prefix}.event.index`], 1);
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.name`],
      `${prefix}.${area}.${eventName}`,
    );
    expect(lastEvent).toHaveProperty([`${prefix}.event.scope`], scope);
    expect(lastEvent).toHaveProperty([`${prefix}.event.state`], null);
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.targetElement`],
      undefined,
    );
    expect(lastEvent).toHaveProperty([`${prefix}.event.timeSincePageLoad`]);
    expect(lastEvent).toHaveProperty([`${prefix}.event.value`], null);
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.xPath`],
      'id("analytics-test-fixture")/BUTTON[1]',
    );
  });

  test("Add a listener by element", async () => {
    const prefix = ga4.prefix;
    const area = "test";
    const eventName = "button.click";

    ga4.addListeners($targetEl1, area, [{ eventName, on: "click" }]);

    expect(window.dataLayer.length).toEqual(1);

    $targetEl1.click();
    expect(window.dataLayer.length).toEqual(2);

    const lastEvent = window.dataLayer[window.dataLayer.length - 1];
    expect(lastEvent).toHaveProperty("event", `${prefix}.${area}.${eventName}`);
    expect(lastEvent).toHaveProperty([`${prefix}.event.areaName`], area);
    expect(lastEvent).toHaveProperty([`${prefix}.event.group`], null);
    expect(lastEvent).toHaveProperty([`${prefix}.event.index`], 1);
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.name`],
      `${prefix}.${area}.${eventName}`,
    );
    expect(lastEvent).toHaveProperty([`${prefix}.event.scope`]);
    expect(lastEvent).toHaveProperty([`${prefix}.event.state`], null);
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.targetElement`],
      undefined,
    );
    expect(lastEvent).toHaveProperty([`${prefix}.event.timeSincePageLoad`]);
    expect(lastEvent).toHaveProperty([`${prefix}.event.value`], null);
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.xPath`],
      'id("analytics-test-fixture")/BUTTON[1]',
    );
  });

  test("Add a listener to elements inside the scope", async () => {
    const prefix = ga4.prefix;
    const area = "test";
    const eventName = "button.click";
    const targetElement = ".target-el-1";

    ga4.addListeners($container, area, [
      { eventName, on: "click", targetElement },
    ]);

    expect(window.dataLayer.length).toEqual(1);

    $targetEl1.click();
    expect(window.dataLayer.length).toEqual(2);

    const lastEvent = window.dataLayer[window.dataLayer.length - 1];
    expect(lastEvent).toHaveProperty("event", `${prefix}.${area}.${eventName}`);
    expect(lastEvent).toHaveProperty([`${prefix}.event.areaName`], area);
    expect(lastEvent).toHaveProperty([`${prefix}.event.group`], null);
    expect(lastEvent).toHaveProperty([`${prefix}.event.index`], 1);
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.name`],
      `${prefix}.${area}.${eventName}`,
    );
    expect(lastEvent).toHaveProperty([`${prefix}.event.scope`]);
    expect(lastEvent).toHaveProperty([`${prefix}.event.state`], null);
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.targetElement`],
      targetElement,
    );
    expect(lastEvent).toHaveProperty([`${prefix}.event.timeSincePageLoad`]);
    expect(lastEvent).toHaveProperty([`${prefix}.event.value`], null);
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.xPath`],
      'id("analytics-test-fixture")/BUTTON[1]',
    );
  });

  test("Add a listener with dynamic data", async () => {
    const prefix = ga4.prefix;
    const area = "test";
    const eventName = "button.click";
    const targetElement = "button";

    ga4.addListeners($container, area, [
      {
        eventName,
        on: "click",
        targetElement,
        data: {
          value: valueGetters.text,
          index: valueGetters.index,
          state: valueGetters.expanded,
        },
      },
    ]);

    $targetEl1.click();

    const targetEl1Event = window.dataLayer[window.dataLayer.length - 1];
    expect(targetEl1Event).toHaveProperty([`${prefix}.event.index`], 1);
    expect(targetEl1Event).toHaveProperty([`${prefix}.event.state`], "opened");
    expect(targetEl1Event).toHaveProperty(
      [`${prefix}.event.value`],
      "Target 1",
    );

    $targetEl2.click();

    const targetEl2Event = window.dataLayer[window.dataLayer.length - 1];
    expect(targetEl2Event).toHaveProperty([`${prefix}.event.index`], 2);
    expect(targetEl2Event).toHaveProperty([`${prefix}.event.state`], "closed");
    expect(targetEl2Event).toHaveProperty(
      [`${prefix}.event.value`],
      "Target 2",
    );
  });

  test("Add a listener with a root event name", async () => {
    const prefix = ga4.prefix;
    const area = "test";
    const eventName = "button.click";
    const rootEventName = "root_event";
    const scope = ".target-el-1";

    ga4.addListeners(scope, area, [{ eventName, on: "click", rootEventName }]);

    $targetEl1.click();

    const lastEvent = window.dataLayer[window.dataLayer.length - 1];
    expect(lastEvent).toHaveProperty("event", `${prefix}.${rootEventName}`);
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.name`],
      `${prefix}.${area}.${eventName}`,
    );
  });

  test("Add a listener with a global root event name", async () => {
    const prefix = ga4.prefix;
    const area = "test";
    const eventName = "button.click";
    const rootEventName = "root_event";
    const scope = ".target-el-1";

    ga4.addListeners(scope, area, [{ eventName, on: "click" }], rootEventName);

    $targetEl1.click();

    const lastEvent = window.dataLayer[window.dataLayer.length - 1];
    expect(lastEvent).toHaveProperty("event", `${prefix}.${rootEventName}`);
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.name`],
      `${prefix}.${area}.${eventName}`,
    );
  });

  test("Add a listener with root data", async () => {
    const area = "test";
    const eventName = "button.click";
    const scope = ".target-el-1";

    ga4.addListeners(scope, area, [
      { eventName, on: "click", rootData: { foo: "bar" } },
    ]);

    $targetEl1.click();

    const lastEvent = window.dataLayer[window.dataLayer.length - 1];
    expect(lastEvent).toHaveProperty("foo", "bar");
  });

  test("Add a listener with default root data", async () => {
    const area = "test";
    const eventName = "button.click";
    const scope = ".target-el-1";

    ga4.addListeners(scope, area, [{ eventName, on: "click" }], null, {
      foo: "bar",
    });

    $targetEl1.click();

    const lastEvent = window.dataLayer[window.dataLayer.length - 1];
    expect(lastEvent).toHaveProperty("foo", "bar");
  });

  test("Add a listener with a custom prefix", async () => {
    ga4.destroy();
    const prefix = "custom";
    const ga4_custom = new GA4({ id: "example", prefix, initAll: false });
    ga4_custom.document = $container;
    const area = "test";
    const eventName = "button.click";
    const scope = ".target-el-1";

    ga4_custom.addListeners(scope, area, [
      { eventName, on: "click", rootData: { foo: "bar" } },
    ]);

    $targetEl1.click();

    const lastEvent = window.dataLayer[window.dataLayer.length - 1];
    expect(lastEvent).toHaveProperty(
      [`${prefix}.event.name`],
      `${prefix}.${area}.${eventName}`,
    );
  });
});

describe("coverage edge paths", () => {
  test("tracker responds only to usage preference and respects do-not-track", () => {
    document.cookie =
      "cookie_preferences=%7B%22usage%22%3Afalse%2C%22settings%22%3Afalse%2C%22marketing%22%3Afalse%2C%22essential%22%3Atrue%7D";
    const tracker = new EventTracker({
      prefix: "custom",
      documentScope: document.body,
    });
    const enable = vi.spyOn(tracker, "enableTracking");
    const disable = vi.spyOn(tracker, "disableTracking");
    tracker.start(false);
    tracker.cookies.events.trigger("changePreference", { settings: true });
    expect(enable).not.toHaveBeenCalled();

    tracker.cookies.events.trigger("changePreference", { usage: true });
    tracker.cookies.events.trigger("changePreference", { usage: false });
    expect(enable).toHaveBeenCalledOnce();
    expect(disable).toHaveBeenCalledOnce();

    Object.defineProperty(navigator, "doNotTrack", {
      configurable: true,
      value: 1,
    });
    const blockedTracker = new EventTracker();
    const blockedEnable = vi.spyOn(blockedTracker, "enableTracking");
    blockedTracker.start(true);
    blockedTracker.cookies.events.trigger("changePreference", { usage: true });
    expect(blockedEnable).not.toHaveBeenCalled();
  });

  test("tracker records base events and skips unsupported scopes and events", () => {
    const tracker = new EventTracker({ documentScope: null });
    expect(tracker.document).toBe(document);
    tracker.recordEvent("plain.event", { value: "kept" });
    expect(tracker.events).toEqual([{ event: "plain.event", value: "kept" }]);
    expect(tracker.computedValue(undefined)).toBe(null);

    tracker.addListeners(undefined, "test", [{ on: "click" }]);
    tracker.addListeners(document.body, "test", [{ on: "" }]);

    const button = document.createElement("button");
    document.body.appendChild(button);
    tracker.addListeners(button, "test", [
      {
        on: "click",
        onCondition: () => false,
        data: { group: () => "group" },
      },
      {
        on: "click",
        onCondition: () => true,
        data: { group: "group" },
        rootData: { missing: undefined },
      },
    ]);
    button.click();
    expect(tracker.events.at(-1)).toMatchObject({
      event: "tna.test.click",
      group: "group",
      missing: null,
    });
    expect(tracker.events).toHaveLength(2);
  });

  test("GA4 records metadata, user preferences, and consent changes", () => {
    document.cookie =
      "cookie_preferences=%7B%22usage%22%3Atrue%2C%22settings%22%3Atrue%2C%22marketing%22%3Afalse%2C%22essential%22%3Atrue%7D";
    document.head.innerHTML = `
      <meta name="tna_root:service" content="catalogue">
      <meta name="tna.page" content="search">
      <script></script>
    `;
    window.matchMedia = vi.fn((query) => ({
      matches: [
        "(prefers-color-scheme: dark)",
        "(forced-colors: active)",
        "(prefers-contrast: more)",
      ].includes(query),
    }));

    const ga4 = new GA4({ id: "example", initAll: false });
    expect(window.dataLayer[0]).toMatchObject({
      service: "catalogue",
      "tna.page": "search",
      "tna.pref.prefers-color-scheme": "dark",
      "tna.pref.forced-colors": true,
      "tna.pref.prefers-contrast": "more",
    });
    expect(document.head.querySelectorAll("script")).toHaveLength(2);
    expect(new GA4({ id: "ignored" })).toBe(ga4);
    ga4.enableTracking();

    window.matchMedia = vi.fn((query) => ({
      matches: query === "(prefers-contrast: less)",
    }));
    expect(ga4.getUserPreferences()["tna.pref.prefers-contrast"]).toBe("less");

    ga4.cookies.set("_ga", "tracking-id");
    ga4.cookies.set("unrelated", "value");
    ga4.cookies.events.trigger("changePreference", { marketing: false });
    ga4.cookies.events.trigger("changePreference", { usage: false });
    expect(window["ga-disable-example"]).toBe(true);
    expect(ga4.cookies.exists("_ga")).toBe(false);
    expect(ga4.cookies.exists("unrelated")).toBe(true);
    ga4.disableTracking();

    ga4.cookies.events.trigger("changePreference", { usage: true });
    expect(window["ga-disable-example"]).toBe(false);
    ga4.gtag("event", "manual");
    expect(window.dataLayer.at(-1)).toEqual(["event", "manual"]);
  });

  test("GA4 without an ID reports the missing ID when tracking is enabled", () => {
    document.cookie =
      "cookie_preferences=%7B%22usage%22%3Afalse%2C%22settings%22%3Afalse%2C%22marketing%22%3Afalse%2C%22essential%22%3Atrue%7D";
    const ga4 = new GA4({ initAll: false });
    ga4.ga4Disable = "ga-disable-without-id";
    expect(() => ga4.enableTracking()).toThrow("ID was not specified");
    expect(() => new GA4({ initAll: false })).not.toThrow();
  });

  test("GA4 initially disables tracking without usage consent", () => {
    document.cookie =
      "cookie_preferences=%7B%22usage%22%3Afalse%2C%22settings%22%3Afalse%2C%22marketing%22%3Afalse%2C%22essential%22%3Atrue%7D";
    const ga4 = new GA4({ id: "denied", initAll: false });

    expect(window["ga-disable-denied"]).toBe(true);
    expect(ga4.cookies.get("ga-disable-denied")).toBe("true");
  });

  test("automatic GA4 initialization reads the document identifier", async () => {
    document.cookie =
      "cookie_preferences=%7B%22usage%22%3Atrue%2C%22settings%22%3Atrue%2C%22marketing%22%3Afalse%2C%22essential%22%3Atrue%7D";
    document.documentElement.dataset.ga4 = "automatic";
    vi.resetModules();
    const { GA4: AutomaticGA4 } =
      await import("../src/nationalarchives/analytics.mjs");

    expect(window.TNAFrontendAnalyticsGA4).toBeInstanceOf(AutomaticGA4);
    expect(window.TNAFrontendAnalyticsGA4.gTagId).toBe("automatic");
  });

  test("analytics helpers cover detached paths, headings, and value states", () => {
    document.body.innerHTML = `
      <section>
        <h2>Section heading</h2>
        <button id="action" aria-expanded="true"></button>
        <button aria-expanded="false"></button>
        <button></button>
      </section>
    `;
    document.querySelector("h2").innerText = "Section heading";
    const [action, closed, plain] = document.querySelectorAll("button");

    expect(helpers.getXPathTo(document.body)).toBe("BODY");
    expect(helpers.getXPathTo(document.createElement("div"))).toBe("DIV");
    expect(
      helpers.getXPathTo({
        id: "",
        tagName: "ORPHAN",
        parentNode: { childNodes: [] },
      }),
    ).toBe('id("undefined")/ORPHAN');
    expect(helpers.getClosestHeading(action)).toBe("Section heading");
    expect(helpers.getClosestHeading(plain)).toBe("Section heading");
    action.innerText = "Action";
    action.innerHTML = "<span>Action</span>";
    action.value = "value";
    expect(helpers.valueGetters.text(action)).toBe("Action");
    expect(helpers.valueGetters.html(action)).toBe("<span>Action</span>");
    expect(helpers.valueGetters.value(action)).toBe("value");
    expect(helpers.valueGetters.index(action, null, null, 2)).toBe(2);
    expect(helpers.valueGetters.instance(action, null, null, null, 3)).toBe(3);
    expect(helpers.valueGetters.checked({ checked: true })).toBe("checked");
    expect(helpers.valueGetters.checked({ checked: false })).toBe("unchecked");
    expect(helpers.valueGetters.expanded(action)).toBe("opened");
    expect(helpers.valueGetters.expanded(closed)).toBe("closed");
    expect(helpers.valueGetters.expanded(plain)).toBe(null);
    expect(helpers.valueGetters.closestHeading(action)).toBe("Section heading");
    expect(helpers.valueGetters.xpath({ target: action })).toBe('id("action")');
  });
});
