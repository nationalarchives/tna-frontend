import Cookies from "@nationalarchives/cookies/src/index.js";

export class Footer {
  constructor($module, options = {}) {
    this.$module = $module;
    this.$themeSelector = this.$module?.querySelector(
      ".tna-footer__theme-selector",
    );
    this.$themeSelectorNotice = this.$module?.querySelector(
      ".tna-footer__theme-selector-notice",
    );
    this.$themeSelectorEnableSettingsCookiesButton =
      this.$themeSelectorNotice &&
      this.$themeSelectorNotice.querySelector(
        ".tna-footer__theme-selector-enable-settings-cookies",
      );
    this.$tnaTemplate = document.querySelector(".tna-template");

    if (
      !this.$module ||
      !this.$themeSelector ||
      !this.$themeSelectorNotice ||
      !this.$themeSelectorEnableSettingsCookiesButton ||
      !this.$tnaTemplate
    ) {
      return;
    }

    this.themeCookieName = options.themeCookieName || "theme";

    this.init();
  }

  init() {
    this.currentTheme = this.$themeSelector.dataset.themeOnLoad;

    this.cookies = new Cookies();

    this.$themeSelectorButtons = this.$themeSelector.querySelectorAll(
      "button.tna-footer__theme-selector-button[value]",
    );

    Array.from(this.$themeSelectorButtons).forEach(($themeSelectorButton) => {
      $themeSelectorButton.addEventListener("click", (event) => {
        const $button = event.currentTarget;
        this.setTheme($button.value);
        this.selectThemeSelectorButton($button);
      });
    });

    this.$themeSelectorEnableSettingsCookiesButton.addEventListener(
      "click",
      () => {
        this.cookies.enablePreference("settings");
      },
    );

    this.cookies.on("changePreference", (data) => {
      if (Object.hasOwn(data, "settings")) {
        if (data.settings === true) {
          this.cookies.set(this.themeCookieName, this.currentTheme);
          this.$themeSelectorNotice.setAttribute("hidden", "");
        } else {
          this.cookies.delete(this.themeCookieName);
          this.$themeSelectorNotice.removeAttribute("hidden");
        }
      }
    });

    this.showThemeSelector();
    this.setTheme(this.currentTheme);
  }

  showThemeSelector() {
    this.$themeSelector.removeAttribute("hidden");
    if (this.cookies.exists(this.themeCookieName)) {
      const $currentThemeButton = Array.from(this.$themeSelectorButtons).find(
        ($button) => $button.value === this.cookies.get(this.themeCookieName),
      );
      if ($currentThemeButton) {
        this.selectThemeSelectorButton($currentThemeButton);
      }
    }
    if (!this.cookies.preference("settings")) {
      this.$themeSelectorNotice.removeAttribute("hidden");
    }
  }

  setTheme(theme) {
    this.$tnaTemplate.classList.remove(
      "tna-template--light-theme",
      "tna-template--dark-theme",
    );
    if (theme === "light") {
      this.$tnaTemplate.classList.add(`tna-template--light-theme`);
    } else if (theme === "dark") {
      this.$tnaTemplate.classList.add(`tna-template--dark-theme`);
    } else if (theme !== "system") {
      return;
    }
    this.currentTheme = theme;
    if (this.cookies.preference("settings")) {
      this.cookies.set(this.themeCookieName, this.currentTheme);
    } else {
      this.$themeSelectorNotice.removeAttribute("hidden");
    }
  }

  selectThemeSelectorButton($selectedButton) {
    Array.from(this.$themeSelectorButtons).forEach(($button) => {
      if ($button.value === $selectedButton.value) {
        $button.classList.remove("tna-button--plain");
        $button.setAttribute("aria-current", true);
      } else {
        $button.classList.add("tna-button--plain");
        $button.removeAttribute("aria-current");
      }
    });
  }
}
