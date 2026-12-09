export class FileInputDroppable {
  constructor($module) {
    this.$module = $module;
    this.$body = this.$module?.querySelector(".tna-form-item__body");
    this.$input = this.$body?.querySelector(".tna-file-input");

    const supportsIntl =
      typeof Intl !== "undefined" &&
      typeof Intl.PluralRules === "function" &&
      typeof Intl.NumberFormat === "function";

    if (!this.$module || !this.$body || !this.$input || !supportsIntl) {
      return;
    }

    this.acceptMutltipleFiles = this.$input.hasAttribute("multiple");
    if (this.$input.dataset.selectedMessages) {
      this.selectedMessages = JSON.parse(this.$input.dataset.selectedMessages);
      const language =
        this.$input.closest("[lang]")?.lang || navigator.language || "en";
      this.pluralRules = new Intl.PluralRules(language);
      this.numberFormat = new Intl.NumberFormat(language);
    }

    this.init();

    this.$input.addEventListener("dragenter", (event) =>
      this.showDropTarget(event),
    );
    this.$input.addEventListener("dragleave", () => this.hideDropTarget());
    this.$input.addEventListener("dragend", () => this.hideDropTarget());
    this.$input.addEventListener("change", () => this.onChange());
    this.$input.addEventListener("drop", () => this.onChange());
  }

  init() {
    this.$droppableArea = document.createElement("div");
    this.$droppableArea.classList.add(
      "tna-file-input__droppable",
      "tna-file-input__droppable--empty",
    );
    this.$droppableArea.dataset.dropFileHere =
      this.$input.dataset.dropFileHere || "Drop file here";
    this.$droppableArea.dataset.dropFilesHere =
      this.$input.dataset.dropFilesHere || "Drop files here";
    this.$body.insertBefore(this.$droppableArea, this.$input);
    this.$droppableArea.appendChild(this.$input);
    this.$pseudoSelectFileText = document.createElement("span");
    this.$pseudoSelectFileText.setAttribute("aria-live", "polite");
    this.$pseudoSelectFileText.classList.add(
      "tna-file-input__droppable-status",
    );
    this.$pseudoSelectFileText.textContent =
      this.$input.dataset.noFileSelected || "No file selected";
    if (this.acceptMutltipleFiles) {
      this.$pseudoSelectFileText.textContent =
        this.$input.dataset.noFilesSelected || "No files selected";
    }
    this.$droppableArea.appendChild(this.$pseudoSelectFileText);
    this.addDropButtons();
    this.$droppableAreaAriaLabel = document.createElement("span");
    this.$droppableAreaAriaLabel.classList.add("tna-visually-hidden");
    this.$droppableAreaAriaLabel.setAttribute("aria-live", "assertive");
    this.$droppableArea.appendChild(this.$droppableAreaAriaLabel);
  }

  addDropButtons() {
    const $droppableButtons = document.createElement("div");
    $droppableButtons.classList.add(
      "tna-button-group",
      "tna-button-group--small",
      "tna-!--margin-block-start-s",
      "tna-file-input__droppable-buttons",
    );
    this.$droppableArea.appendChild($droppableButtons);
    const $pseudoSelectFileButton = document.createElement("span");
    $pseudoSelectFileButton.classList.add("tna-button");
    $pseudoSelectFileButton.textContent =
      this.$input.dataset.chooseFile || "Choose file";
    const $pseudoDropFileButton = document.createElement("span");
    $pseudoDropFileButton.textContent =
      this.$input.dataset.orDropFile || "or drop file";
    if (this.acceptMutltipleFiles) {
      $pseudoSelectFileButton.textContent =
        this.$input.dataset.chooseFiles || "Choose files";
      $pseudoDropFileButton.textContent =
        this.$input.dataset.orDropFiles || "or drop files";
    }
    $droppableButtons.appendChild($pseudoSelectFileButton);
    $droppableButtons.appendChild($pseudoDropFileButton);
  }

  /* eslint-disable-next-line class-methods-use-this */
  isContainingFiles(dataTransfer) {
    const hasNoTypesInfo = !dataTransfer.types.length;
    const isDraggingFiles = dataTransfer.types.some((type) => type === "Files");
    return hasNoTypesInfo || isDraggingFiles;
  }

  showDropTarget(event, updateAriaLabel = true) {
    if (event.dataTransfer && this.isContainingFiles(event.dataTransfer)) {
      let classToAdd = "tna-file-input__droppable--over";
      if (event.dataTransfer.items.length) {
        classToAdd = "tna-file-input__droppable--over-multiple";
      }
      this.$droppableArea.classList.add(classToAdd);

      if (updateAriaLabel) {
        this.$droppableAreaAriaLabel.textContent =
          this.$input.dataset.enteredDropZone || "Entered drop zone";
      }
    }
  }

  hideDropTarget(updateAriaLabel = true) {
    this.$droppableArea.classList.remove(
      "tna-file-input__droppable--over",
      "tna-file-input__droppable--over-multiple",
    );
    if (updateAriaLabel) {
      this.$droppableAreaAriaLabel.textContent =
        this.$input.dataset.leftDropZone || "Left drop zone";
    }
  }

  onChange() {
    const { files } = this.$input;
    if (this.acceptMutltipleFiles) {
      if (files.length) {
        let label =
          this.$input.dataset.filesSelected || "{count} files selected";
        /* eslint-disable-next-line no-magic-numbers */
        if (files.length === 1) {
          label = this.$input.dataset.fileSelected || "{count} file selected";
        }
        let count = files.length;
        if (this.selectedMessages) {
          const category = this.pluralRules.select(files.length);
          label =
            this.selectedMessages[category] ||
            this.selectedMessages.other ||
            label;
          count = this.numberFormat.format(files.length);
        }
        this.$pseudoSelectFileText.textContent = label.replaceAll(
          "{count}",
          count,
        );
      } else {
        this.$pseudoSelectFileText.textContent =
          this.$input.dataset.noFilesSelected || "No files selected";
      }
    } else {
      this.$pseudoSelectFileText.textContent =
        /* eslint-disable-next-line no-magic-numbers */
        files[0]?.name ||
        this.$input.dataset.noFileSelected ||
        "No file selected";
    }
    if (files.length) {
      this.$droppableArea.classList.remove("tna-file-input__droppable--empty");
    } else {
      this.$droppableArea.classList.add("tna-file-input__droppable--empty");
    }
    this.hideDropTarget(false);
  }
}
