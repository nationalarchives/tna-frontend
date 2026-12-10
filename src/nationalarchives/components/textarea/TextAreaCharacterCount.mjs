export default class TextAreaCharacterCount {
  constructor($module, options = {}) {
    this.$module = $module;
    this.$formFieldInput =
      this.$module && this.$module.querySelector(".tna-textarea");
    this.$formFieldCharacterCount =
      this.$module && this.$module.querySelector(".tna-textarea-count");
    this.$formFieldCharacterCountScreenReader =
      this.$module &&
      this.$module.querySelector(".tna-textarea-count__screen-reader-status");
    this.max = parseInt(this.$formFieldInput?.dataset?.maxLength, 10);

    if (
      !this.$module ||
      !this.$formFieldInput ||
      !this.$formFieldCharacterCount ||
      !this.$formFieldCharacterCountScreenReader ||
      !this.max
    ) {
      return;
    }

    const countConfigOptions = {
      length: { labels: ["character", "characters"] },
      characters: {
        labels: ["character", "characters"],
        segmenterGranularity: "grapheme",
      },
      words: { labels: ["word", "words"], segmenterGranularity: "word" },
    };

    this.countType = this.$formFieldInput?.dataset?.countType || "length";
    if (!countConfigOptions[this.countType]) {
      throw new Error(`Unsupported count type: ${this.countType}`);
    }
    this.config = countConfigOptions[this.countType];
    if (this.$formFieldInput.dataset.countMessages) {
      this.messages = JSON.parse(this.$formFieldInput.dataset.countMessages);
    }

    this.init(options);
  }

  init(options) {
    const language =
      options.language ||
      this.$formFieldInput.closest("[lang]")?.lang ||
      navigator.language ||
      "en";
    if (this.messages) {
      this.pluralRules = new Intl.PluralRules(language);
      this.numberFormat = new Intl.NumberFormat(language);
    }
    this.segmenter = null;
    if (
      typeof Intl !== "undefined" &&
      typeof Intl.Segmenter === "function" &&
      this.config.segmenterGranularity
    ) {
      this.segmenter = new Intl.Segmenter(language, {
        granularity: this.config.segmenterGranularity,
      });
    }
    this.threshold =
      options.threshold ||
      parseInt(this.$formFieldInput?.dataset?.countThreshold, 10) ||
      /* eslint-disable-next-line no-magic-numbers */
      0;
    this.debounceDuration =
      options.debounceDuration ||
      parseInt(this.$formFieldInput?.dataset?.debounceDuration, 10) ||
      /* eslint-disable-next-line no-magic-numbers */
      1000;
    /* eslint-disable-next-line no-magic-numbers */
    this.intervalChecker = options.intervalChecker || 1000;
    this.debounceTimeout = null;
    this.lastInputValue = "";

    this.$formFieldInput.addEventListener("input", () => {
      this.handleInput();
      this.lastInputTimestamp = Date.now();
    });
    this.$formFieldInput.addEventListener("focus", () => {
      this.handleFocus();
    });
    this.$formFieldInput.addEventListener("blur", () => {
      this.handleBlur();
    });
    this.updateVisualCharacterCount();
    this.updateScreenReaderCharacterCount();
  }

  handleFocus() {
    this.valueChecker = window.setInterval(() => {
      if (
        !this.lastInputTimestamp ||
        /* eslint-disable-next-line no-magic-numbers */
        Date.now() - this.intervalChecker / 2 >= this.lastInputTimestamp
      ) {
        this.updateIfValueChanged();
      }
    }, this.intervalChecker);
  }

  handleBlur() {
    if (this.valueChecker) {
      window.clearInterval(this.valueChecker);
    }
    this.updateScreenReaderCharacterCount();
  }

  updateIfValueChanged() {
    if (this.$formFieldInput.value !== this.lastInputValue) {
      this.lastInputValue = this.$formFieldInput.value;
      this.updateVisualCharacterCount();
      this.updateScreenReaderCharacterCount();
    }
  }

  handleInput() {
    this.updateVisualCharacterCount();
    clearTimeout(this.debounceTimeout);
    this.debounceTimeout = setTimeout(() => {
      this.updateScreenReaderCharacterCount();
    }, this.debounceDuration);
  }

  getCurrentLength() {
    const rawValue = this.$formFieldInput.value;

    if (this.countType === "length") {
      return rawValue.length;
    }

    if (this.countType === "characters") {
      if (this.segmenter) {
        const segments = Array.from(this.segmenter.segment(rawValue));
        return segments.length;
      }
      return Array.from(rawValue).length;
    }

    if (this.countType === "words") {
      if (this.segmenter) {
        const segments = Array.from(this.segmenter.segment(rawValue));
        return segments.filter((segment) => segment.isWordLike).length;
      }
      return rawValue.trim().split(/\s+/).length;
    }

    /* eslint-disable-next-line no-magic-numbers */
    return 0;
  }

  getCurrentLengthMessage() {
    const currentLength = this.getCurrentLength();
    if (this.messages) {
      const difference = Math.abs(this.max - currentLength);
      let kind = "remaining";
      if (currentLength > this.max) {
        kind = "tooMany";
      }
      const messages = this.messages[kind];
      const category = this.pluralRules.select(difference);
      const message = messages && (messages[category] || messages.other);
      if (message) {
        return message.replaceAll(
          "{count}",
          this.numberFormat.format(difference),
        );
      }
    }

    const [singularLabel, pluralLabel] = this.config.labels;
    let typeLabel = pluralLabel;
    /* eslint-disable-next-line no-magic-numbers */
    if (Math.abs(this.max - currentLength) === 1) {
      typeLabel = singularLabel;
    }
    if (currentLength > this.max) {
      return `You have ${new Intl.NumberFormat().format(currentLength - this.max)} ${typeLabel} too many`;
    }
    return `You have ${new Intl.NumberFormat().format(this.max - currentLength)} ${typeLabel} remaining`;
  }

  isOverThreshold() {
    return this.getCurrentLength() > this.max;
  }

  updateVisualCharacterCount() {
    if (this.threshold) {
      /* eslint-disable-next-line no-magic-numbers */
      if (this.getCurrentLength() > this.max * (this.threshold / 100)) {
        this.showCharacterCount();
      } else {
        this.hideCharacterCount();
      }
    }

    this.$formFieldCharacterCount.innerText = this.getCurrentLengthMessage();
    if (this.isOverThreshold()) {
      this.$formFieldInput.classList.add("tna-textarea--error");
      this.$formFieldCharacterCount.classList.add("tna-textarea-count--error");
    } else {
      this.$formFieldInput.classList.remove("tna-textarea--error");
      this.$formFieldCharacterCount.classList.remove(
        "tna-textarea-count--error",
      );
    }
  }

  updateScreenReaderCharacterCount() {
    const currentLengthMessage = this.getCurrentLengthMessage();
    this.$formFieldCharacterCountScreenReader.innerText = currentLengthMessage;
  }

  showCharacterCount() {
    this.$formFieldCharacterCount.removeAttribute("hidden");
    this.$formFieldCharacterCountScreenReader.removeAttribute("aria-hidden");
  }

  hideCharacterCount() {
    this.$formFieldCharacterCount.setAttribute("hidden", "");
    this.$formFieldCharacterCountScreenReader.setAttribute(
      "aria-hidden",
      "true",
    );
  }
}
