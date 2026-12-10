export class TableExpandable {
  constructor($module) {
    this.$module = $module;
    this.$table = this.$module?.querySelector("table");
    this.tableId = this.$table?.id;
    this.$header = this.$module?.querySelector("thead");
    this.$body = this.$module?.querySelector("tbody");
    // this.$foot = this.$module?.querySelector("tfoot");
    /* eslint-disable-next-line no-magic-numbers */
    this.initialRows = parseInt(this.$module.dataset.initialRows, 10) || 0;
    this.totalBodyRows = this.$body?.querySelectorAll(
      "tr:not(.tna-table__toggle-row)",
    ).length;
    /* eslint-disable-next-line no-magic-numbers */
    this.columns = this.$header?.querySelectorAll("th")?.length || 0;
    this.$toggleRow = this.$body?.querySelector(".tna-table__toggle-row");
    this.$toggleRowText = this.$toggleRow?.querySelector(
      ".tna-table__toggle-text",
    );
    this.$toggleButton = this.$toggleRow?.querySelector(
      ".tna-table__toggle-button",
    );
    this.$toggleButtonText =
      this.$toggleButton?.querySelector(".tna-button__text");

    if (
      !this.$module ||
      !this.tableId ||
      !this.$toggleButtonText ||
      !this.columns ||
      !this.initialRows ||
      this.initialRows >= this.totalBodyRows
    ) {
      return;
    }

    this.init();
  }

  init() {
    this.expanded = false;

    this.$toggleButton.addEventListener("click", () => {
      if (this.expanded) {
        this.hide();
      } else {
        this.show();
      }
      this.expanded = !this.expanded;
    });

    this.$toggleRow.removeAttribute("hidden");

    this.hide();
  }

  hide() {
    this.$module.focus();
    const $rows = this.$body?.querySelectorAll("tr");
    $rows?.forEach(($row, index) => {
      if (
        index >= this.initialRows &&
        !$row.classList.contains("tna-table__toggle-row")
      ) {
        $row.setAttribute("hidden", "");
      }
    });
    // this.$foot?.setAttribute("hidden", "");
    this.$toggleRowText.innerText = `Showing ${this.initialRows} of ${this.totalBodyRows} rows`;
    this.$toggleButton.classList.remove("tna-table__toggle-button--expanded");
    this.$toggleButton.setAttribute("aria-expanded", "false");
    this.$toggleButton.setAttribute(
      "aria-label",
      `Show all rows in this table`,
    );
    this.$toggleButtonText.textContent = "Show all rows";
  }

  show() {
    this.$module.focus();
    const $rows = this.$body?.querySelectorAll("tr");
    $rows?.forEach(($row, index) => {
      if (index >= this.initialRows) {
        $row.removeAttribute("hidden");
      }
    });
    // this.$foot?.removeAttribute("hidden");
    this.$toggleRowText.innerText = `Showing all ${this.totalBodyRows} rows`;
    this.$toggleButton.setAttribute("aria-expanded", "true");
    this.$toggleButton.setAttribute(
      "aria-label",
      `Show the first ${this.initialRows} rows in this table`,
    );
    this.$toggleButtonText.textContent = `Show first ${this.initialRows} rows`;
  }
}
