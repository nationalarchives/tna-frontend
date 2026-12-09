export class DateInputProgressive {
  constructor($module) {
    this.$module = $module;
    this.$yearWrapper = this.$module?.querySelector(
      ".tna-date-input__item--year",
    );
    this.$yearInput = this.$yearWrapper?.querySelector("input");
    this.$monthWrapper = this.$module?.querySelector(
      ".tna-date-input__item--month",
    );
    this.$monthInput = this.$monthWrapper?.querySelector("input");
    this.$dayWrapper = this.$module?.querySelector(
      ".tna-date-input__item--day",
    );
    this.$dayInput = this.$dayWrapper?.querySelector("input");

    if (
      !this.$module ||
      !this.$yearInput ||
      !this.$monthInput ||
      !this.$dayInput
    ) {
      return;
    }

    this.monthNames = JSON.parse(this.$module.dataset.monthNames.split(",")).map(
      (name) => name.toLowerCase(),
    );
    this.update();
    window.addEventListener("pageshow", () => this.update());

    if (this.$yearInput) {
      this.$yearInput.addEventListener("keyup", () => this.update());
      this.$yearInput.addEventListener("change", () => this.update());
      this.$yearInput.addEventListener("blur", () => this.update());
    }
    if (this.$monthInput) {
      this.$monthInput.addEventListener("keyup", () => this.update());
      this.$monthInput.addEventListener("change", () => this.update());
      this.$monthInput.addEventListener("blur", () => this.update());
    }
  }

  update() {
    if (this.isValidYear()) {
      this.showMonth();
      if (this.isValidMonth()) {
        this.showDay();
      } else {
        this.hideDay();
      }
    } else {
      this.hideMonth();
      this.hideDay();
    }
  }

  isValidYear() {
    const yearValue = parseInt(this.$yearInput.value.trim(), 10);
    /* eslint-disable-next-line no-magic-numbers */
    return !isNaN(this.$yearInput.value) && !isNaN(yearValue) && yearValue > 0;
  }

  isValidMonth() {
    const monthRawValue = this.$monthInput.value.trim();
    const monthIntValue = parseInt(monthRawValue, 10);
    const validMonthStrings = [
      "january",
      "february",
      "march",
      "april",
      "may",
      "june",
      "july",
      "august",
      "september",
      "october",
      "november",
      "december",
      "jan",
      "feb",
      "mar",
      "apr",
      "jun",
      "jul",
      "aug",
      "sep",
      "oct",
      "nov",
      "dec",
    ];
    return (
      (!isNaN(this.$monthInput.value) &&
        !isNaN(monthIntValue) &&
        /* eslint-disable-next-line no-magic-numbers */
        monthIntValue > 0 &&
        /* eslint-disable-next-line no-magic-numbers */
        monthIntValue <= 12) ||
      validMonthStrings.includes(monthRawValue.toLowerCase()) ||
      this.monthNames.includes(monthRawValue.toLowerCase())
    );
  }

  showMonth() {
    if (this.$monthWrapper) {
      this.$monthWrapper.removeAttribute("hidden");
    }
  }

  hideMonth() {
    if (this.$monthWrapper) {
      this.$monthWrapper.setAttribute("hidden", "");
    }
  }

  showDay() {
    if (this.$dayWrapper) {
      this.$dayWrapper.removeAttribute("hidden");
    }
  }

  hideDay() {
    if (this.$dayWrapper) {
      this.$dayWrapper.setAttribute("hidden", "");
    }
  }
}
