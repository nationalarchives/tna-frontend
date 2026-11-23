import uuidv4 from "./uuid.mjs";

export const iso8601ToPrettyDatetime = (datetime) => {
  if (!datetime) {
    throw new Error("No datetime provided");
  }

  const date = new Date(datetime);
  if (isNaN(date.valueOf())) {
    throw new Error("Invalid datetime provided");
  }

  const dayString = date.toLocaleDateString("en-GB", {
    weekday: "long",
  });
  const dateString = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const hasTime =
    typeof datetime === "number" ||
    /([0-1][0-9]|2[0-3]):[0-5][0-9]/.test(datetime);

  if (hasTime) {
    let timeString = date.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
    if (date.getSeconds()) {
      timeString = date.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }
    return `${dayString} ${dateString}, ${timeString}`;
  }
  return `${dayString} ${dateString}`;
};

/*
 * ==========================================
 * Transform any <time> element into a pretty
 * and human readable format that is based on
 * the valid ISO 8601 datetime attribute. The
 * replaced value will be localised according
 * to user's system settings, repurposing the
 * original text content as a title attribute
 * to allow users to see the value. A null or
 * invalid datetime format will result in the
 * element not being modified. If the updated
 * value is similar to the starting value for
 * the element text content, then the element
 * will not be updated to avoid redundancy.
 * ------------------------------------------
 * For example if the user's system has a UTC
 * timezone set then the element:
 *
 *   <time
 *     datetime="2026-03-05T13:48:00-05:00"
 *   >
 *     5 March 2026, 13:48 (UTC -5)
 *   </time>
 *
 * would become:
 *
 *   <time
 *     datetime="2026-03-05T13:48:00-05:00"
 *     title="5 March 2026, 13:48 (UTC -5)"
 *   >
 *     Thursday 5 March 2026, 09:48
 *   </time>
 * ==========================================
 */
export const updateTimeElement = ($el) => {
  const datetime = $el.getAttribute("datetime");

  try {
    const prettyDatetime = iso8601ToPrettyDatetime(datetime);
    if (!prettyDatetime.includes($el.textContent)) {
      $el.setAttribute("title", $el.textContent);
      $el.textContent = prettyDatetime;
    }
    // eslint-disable-next-line no-unused-vars
  } catch (error) {
    // Do nothing if the datetime is invalid or not provided
  }
};

const tableWrappersWithTabindex = new WeakSet();

export const checkTableForScroll = ($tableWrapper) => {
  const $caption = $tableWrapper.querySelector("caption");
  if (!($tableWrapper.dataset.tableScrollInitialised === "true")) {
    /* eslint-disable-next-line no-magic-numbers */
    if ($tableWrapper.hasAttribute("tabindex") && $tableWrapper.tabIndex >= 0) {
      tableWrappersWithTabindex.add($tableWrapper);
    }
    if ($caption && !$caption.id) {
      $caption.id = `table-caption-${uuidv4()}`;
    }
    $tableWrapper.dataset.tableScrollInitialised = "true";
  }
  if ($tableWrapper.scrollWidth > $tableWrapper.clientWidth) {
    if (!tableWrappersWithTabindex.has($tableWrapper)) {
      $tableWrapper.setAttribute("tabindex", "0");
      $tableWrapper.setAttribute("role", "region");
      if ($caption) {
        $tableWrapper.setAttribute("aria-labelledby", $caption.id);
      }
    }
    $tableWrapper.classList.add("tna-table-wrapper--scroll");
  } else {
    if (!tableWrappersWithTabindex.has($tableWrapper)) {
      $tableWrapper.removeAttribute("tabindex");
      $tableWrapper.removeAttribute("role");
      $tableWrapper.removeAttribute("aria-labelledby");
    }
    $tableWrapper.classList.remove("tna-table-wrapper--scroll");
  }
};
