export class SkipLinks {
  constructor($module) {
    this.$module = $module;
    this.$links = this.$module?.querySelectorAll(
      'a.tna-skip-links__link[href^="#"]',
    );

    if (!this.$module || !this.$links.length) {
      return;
    }

    this.init();
  }

  init() {
    Array.from(this.$links).forEach(($link) => {
      const linkedElementId = $link.getAttribute("href")?.split("#").pop();
      const $linkedElement =
        linkedElementId && document.getElementById(linkedElementId);
      if ($linkedElement) {
        $link.addEventListener("click", () => {
          if (!$linkedElement.getAttribute("tabindex")) {
            $linkedElement.setAttribute("tabindex", "-1");
            $linkedElement.classList.add("tna-!--no-focus-style");
            $linkedElement.addEventListener(
              "blur",
              () => {
                $linkedElement.removeAttribute("tabindex");
                $linkedElement.classList.remove("tna-!--no-focus-style");
              },
              { once: true },
            );
          }
          $linkedElement.focus();
        });
      }
    });
  }
}
