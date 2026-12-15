import Cookies from "@nationalarchives/cookies/src/index.js";

export { Cookies };

export class NotificationBanner {
  constructor($module) {
    this.$module = $module;
    this.$dismissButton = this.$module?.querySelector(
      ".tna-notification-banner__dismiss",
    );
    this.notificationId = this.$dismissButton?.value;

    if (!this.$module || !this.notificationId) {
      return;
    }

    this.cookieName =
      this.$module.dataset.cookieName || "dismissed_notifications";
    this.cookies = new Cookies();

    if (this.cookies.preference("settings")) {
      this.init();
    } else {
      this.cookies.once("changePreference", (policies) => {
        if (policies.settings) {
          this.init();
        }
      });
    }
  }

  init() {
    if (this.dismissedNotifications.includes(this.notificationId)) {
      this.hide();
      return;
    }

    this.$dismissButton.hidden = false;
    this.$dismissButton.addEventListener("click", () => {
      this.handleDismiss();
    });
  }

  get dismissedNotifications() {
    return JSON.parse(this.cookies.get(this.cookieName) || "[]");
  }

  set dismissedNotifications(value) {
    this.cookies.set(this.cookieName, JSON.stringify(value), { session: true });
  }

  handleDismiss() {
    const dismissedNotificationsSet = new Set(this.dismissedNotifications);
    dismissedNotificationsSet.add(this.notificationId);
    this.dismissedNotifications = Array.from(dismissedNotificationsSet);
    this.hide();
  }

  hide() {
    this.$module.hidden = true;
  }
}
