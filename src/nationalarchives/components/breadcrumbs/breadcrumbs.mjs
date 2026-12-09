import uuidv4 from "../../lib/uuid.mjs";

export class Breadcrumbs {
  constructor($module) {
    this.$module = $module;
    this.$breadcrumbsList = this.$module?.querySelector(
      ".tna-breadcrumbs__list",
    );
    this.$breadcrumbs = this.$breadcrumbsList?.querySelectorAll(
      ".tna-breadcrumbs__item",
    );

    if (!this.$module || !this.$breadcrumbsList || !this.$breadcrumbs) {
      return;
    }

    if (
      /* eslint-disable-next-line no-magic-numbers */
      this.$breadcrumbs.length > 2 &&
      !this.$module.classList.contains("tna-breadcrumbs--no-collapse")
    ) {
      this.init();
    }
  }

  init() {
    const uniqueId = `tna-breadcrumbs-${uuidv4()}`;
    const $expandable = document.createElement("li");
    $expandable.classList.add(
      "tna-breadcrumbs__item",
      "tna-breadcrumbs__item--expandable",
    );
    $expandable.style.display = "none";

    const $expandButton = document.createElement("button");
    $expandButton.classList.add("tna-breadcrumbs__link");
    const $expandLabel = document.createElement("span");
    $expandLabel.classList.add("tna-visually-hidden");
    $expandLabel.textContent =
      this.$module.dataset.expandLabel || "Expand breadcrumbs";
    $expandButton.append($expandLabel, "\u2026");
    $expandButton.setAttribute("type", "button");
    $expandButton.setAttribute("aria-expanded", "false");
    $expandButton.setAttribute("aria-controls", uniqueId);
    $expandButton.addEventListener("click", () => {
      this.$module.classList.remove("tna-breadcrumbs--collapsed");
      $expandable.remove();
      this.$module.setAttribute("tabindex", "0");
      this.$module.focus();
      this.$module.addEventListener(
        "blur",
        () => {
          this.$module.removeAttribute("tabindex");
        },
        { once: true },
      );
    });
    $expandable.appendChild($expandButton);

    this.$breadcrumbsList.setAttribute("id", uniqueId);
    this.$breadcrumbsList.insertBefore(
      $expandable,
      /* eslint-disable-next-line no-magic-numbers */
      this.$breadcrumbs[this.$breadcrumbs.length - 2].nextSibling,
    );

    this.$module.classList.add("tna-breadcrumbs--collapsed");
  }
}
