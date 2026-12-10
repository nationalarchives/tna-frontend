export class TableScrollable {
  constructor($module) {
    this.$module = $module;
    this.$caption = this.$module?.querySelector("caption");

    if (!this.$module || !this.$caption || !this.$caption.id) {
      return;
    }

    this.init();
  }

  init() {
    this.isScrollable = false;

    this.resizeObserver = new ResizeObserver((entries) =>
      entries
        .filter((entry) => entry.contentBoxSize)
        .forEach((entry) => {
          this.handleResize(entry);
        }),
    );

    this.resizeObserver.observe(this.$module);
  }

  handleResize(resizeElement) {
    /* eslint-disable-next-line no-magic-numbers */
    const width = resizeElement.contentBoxSize[0]?.inlineSize || 0;
    const { scrollWidth } = resizeElement.target;

    if (scrollWidth > width && this.isScrollable !== true) {
      this.isScrollable = true;
      this.$module.setAttribute("tabindex", "0");
      this.$module.setAttribute("role", "region");
      this.$module.setAttribute("aria-labelledby", this.$caption.id);
      this.$module.classList.add("tna-table-wrapper--scroll");
    } else if (scrollWidth <= width && this.isScrollable === true) {
      this.isScrollable = false;
      this.$module.removeAttribute("tabindex");
      this.$module.removeAttribute("role");
      this.$module.removeAttribute("aria-labelledby");
      this.$module.classList.remove("tna-table-wrapper--scroll");
    }
  }
}
