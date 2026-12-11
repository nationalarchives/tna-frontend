export default class TextAreaItemisedRows {
  constructor($module, options = {}) {
    this.$module = $module;
    this.$formItemInput = this.$module?.querySelector(".tna-textarea");
    this.$formItemHeader = this.$module?.querySelector(
      ".tna-form-item__header",
    );
    this.$formItemInputHint = this.$module?.querySelector(
      ".tna-form-item__hint",
    );
    this.$formItemBody = this.$module?.querySelector(".tna-form-item__body");

    if (
      !this.$module ||
      !this.$formItemHeader ||
      !this.$formItemInput ||
      !this.$formItemBody ||
      this.$formItemInput.getAttribute("hidden") !== null
    ) {
      return;
    }

    if (!(this.$formItemInput instanceof HTMLTextAreaElement)) {
      throw new Error("Expected a textarea element");
    }

    this.labels = JSON.parse(
      this.$formItemInput.dataset.itemiseRowsLabels || "{}",
    );
    this.enhancedHint =
      options.enhancedHint ||
      this.labels.enhancedHint ||
      "Enter an item and press enter";
    if (this.labels.count) {
      const language =
        options.language ||
        this.$formItemInput.closest("[lang]")?.lang ||
        navigator.language ||
        "en";
      this.pluralRules = new Intl.PluralRules(language);
      this.numberFormat = new Intl.NumberFormat(language);
    }
    this.values = this.$formItemInput.value
      .split("\n")
      .map((value) => value.trim())
      .filter((value) => value);
    this.id = this.$formItemInput.id;

    this.init();
  }

  init() {
    this.$formFieldNewInput = this.createNewInput();
    this.$formItemBody.appendChild(this.$formFieldNewInput);

    this.$formFieldNewInputAddButton = this.createNewInputAddButton();
    this.$formItemBody.appendChild(this.$formFieldNewInputAddButton);

    this.$formFieldLiveAria = document.createElement("div");
    this.$formFieldLiveAria.setAttribute("aria-live", "assertive");
    this.$formFieldLiveAria.classList.add("tna-visually-hidden");
    this.$module.appendChild(this.$formFieldLiveAria);

    this.$formFieldCounter = this.createFormFieldCounter();
    this.$module.appendChild(this.$formFieldCounter);
    this.$formFieldNewInput.setAttribute(
      "aria-describedby",
      `${this.$formFieldNewInput.getAttribute("aria-describedby")} ${this.$formFieldCounter.id}`,
    );

    this.$valuesList = document.createElement("ul");
    this.$valuesList.classList.add(
      "tna-compound-filters",
      "tna-!--margin-block-start-xs",
    );
    this.$module.appendChild(this.$valuesList);

    if (!this.$formItemInputHint) {
      this.$formItemInputHint = this.createFormFieldHint();
      this.$formItemBody.parentNode.insertBefore(
        this.$formItemInputHint,
        this.$formItemBody,
      );
    }
    this.$formItemInputHint.innerText = this.enhancedHint;

    this.addEventListeners();
    this.updateList();
  }

  createNewInput() {
    const $formFieldNewInput = document.createElement("input");
    $formFieldNewInput.classList.add("tna-text-input");
    ["id", "aria-describedby"].forEach((attribute) => {
      $formFieldNewInput.setAttribute(
        attribute,
        this.$formItemInput.getAttribute(attribute) || "",
      );
      this.$formItemInput.removeAttribute(attribute);
    });
    this.$formItemInput.setAttribute("hidden", "");

    return $formFieldNewInput;
  }

  createNewInputAddButton() {
    const $formFieldNewInputAddButton = document.createElement("button");
    $formFieldNewInputAddButton.setAttribute("type", "button");
    $formFieldNewInputAddButton.classList.add(
      "tna-button",
      "tna-button--small",
    );
    $formFieldNewInputAddButton.innerText = this.labels.add || "Add";
    $formFieldNewInputAddButton.setAttribute(
      "aria-label",
      (this.labels.addAriaLabel || "Add to list for '{label}'").replaceAll(
        "{label}",
        this.$formItemHeader.innerText,
      ),
    );

    return $formFieldNewInputAddButton;
  }

  createFormFieldCounter() {
    const $formFieldCounter = document.createElement("p");
    $formFieldCounter.id = `${this.id}-list-helper`;
    $formFieldCounter.classList.add("tna-!--margin-block-start-xs");

    return $formFieldCounter;
  }

  createFormFieldHint() {
    const $formItemInputHint = document.createElement("p");
    $formItemInputHint.classList.add("tna-form-item__hint");
    $formItemInputHint.id = `${this.id}-hint`;
    this.$formFieldNewInput.setAttribute(
      "aria-describedby",
      `${this.$formFieldNewInput.getAttribute("aria-describedby")} ${this.id}-hint`,
    );

    return $formItemInputHint;
  }

  addEventListeners() {
    this.$formItemInput.addEventListener("keyup", () => this.updateList());
    this.$formFieldNewInput.addEventListener("keypress", (event) => {
      if (event.key === "Enter") {
        this.appendValue(event.target.value);
      }
    });

    this.$formFieldNewInputAddButton.addEventListener("click", () => {
      this.appendValue(this.$formFieldNewInput.value);
    });

    this.$valuesList.addEventListener("blur", () => {
      this.$valuesList.removeAttribute("tabindex");
      this.updateAriaText("");
    });
  }

  updateAriaText(content) {
    this.$formFieldLiveAria.innerText = content;
  }

  /* eslint-disable-next-line class-methods-use-this */
  normaliseValue(value) {
    return value.replace(/\s{2,}/u, " ").trim();
  }

  isValueInList(value) {
    return this.values
      .map((eachValue) => this.normaliseValue(eachValue).toLowerCase())
      .includes(value.toLowerCase().trim());
  }

  appendValue(value) {
    const newValue = this.normaliseValue(value);
    if (newValue) {
      if (this.isValueInList(newValue)) {
        this.updateAriaText(
          (this.labels.alreadyAdded || "'{value}' already added").replaceAll(
            "{value}",
            newValue,
          ),
        );
      } else {
        this.values.push(newValue);
        this.$formItemInput.value = this.values.join("\n");
        this.updateList();
        this.updateAriaText(
          (this.labels.added || "'{value}' added").replaceAll(
            "{value}",
            newValue,
          ),
        );
      }
    } else {
      this.updateAriaText(this.labels.empty || "Enter an item to add");
    }
    this.$formFieldNewInput.value = "";
    this.$formFieldNewInput.focus();
  }

  removeValue(value) {
    const removeValue = this.normaliseValue(value);
    if (removeValue && this.isValueInList(removeValue)) {
      this.values = this.values.filter(
        (existingValue) => existingValue !== removeValue,
      );
      this.$formItemInput.value = this.values.join("\n");
      this.updateList();
      this.updateAriaText(
        (this.labels.removed || "'{value}' removed").replaceAll(
          "{value}",
          removeValue,
        ),
      );
    }
    if (this.values.length) {
      this.$valuesList.setAttribute("tabindex", "0");
      this.$valuesList.focus();
    } else {
      this.$formFieldNewInput.focus();
    }
  }

  updateList() {
    this.$valuesList.innerHTML = "";
    this.values
      .map((value) => {
        const $item = document.createElement("li");
        $item.classList.add("tna-compound-filters__item");
        const $itemLabel = document.createElement("span");
        $itemLabel.innerText = value;
        $item.appendChild($itemLabel);

        const $removeItemButton = document.createElement("button");
        $removeItemButton.innerText = (
          this.labels.remove || "Remove '{value}'"
        ).replaceAll("{value}", value);
        $removeItemButton.setAttribute("type", "button");
        $removeItemButton.classList.add("tna-compound-filters__link");
        $removeItemButton.addEventListener("click", () => {
          this.removeValue(value);
        });
        $item.appendChild($removeItemButton);
        return $item;
      })
      .forEach(($item) => this.$valuesList.appendChild($item));

    if (this.labels.count) {
      const category = this.pluralRules.select(this.values.length);
      const message = this.labels.count[category] || this.labels.count.other;
      if (message) {
        this.$formFieldCounter.innerText = message.replaceAll(
          "{count}",
          this.numberFormat.format(this.values.length),
        );
        return;
      }
    }
    let innerTextItemValue = "item";
    /* eslint-disable-next-line no-magic-numbers */
    if (this.values.length !== 1) {
      innerTextItemValue += "s";
    }
    const innerTextValue = `${new Intl.NumberFormat().format(this.values.length)} ${innerTextItemValue} added`;
    this.$formFieldCounter.innerText = innerTextValue;
  }
}
