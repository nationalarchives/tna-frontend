export default {
  title: "Tests/Blank components",
  render: () => `
      <div data-module="tna-accordion"></div>
      <div data-module="tna-accordion">
        <div class="tna-accordion__item"></div>
      </div>
      <div data-module="tna-accordion">
        <button class="tna-accordion__toggle-all"></button>
        <div class="tna-accordion__item"></div>
      </div>
      <div data-module="tna-breadcrumbs"></div>
      <div data-module="tna-code-block"></div>
      <div data-module="tna-cookie-banner"></div>
      <div data-module="tna-date-input-progressive"></div>
      <div data-module="tna-error-summary"></div>
      <div data-module="tna-file-input"></div>
      <div data-module="tna-footer"></div>
      <div data-module="tna-gallery"></div>
      <div data-module="tna-global-header"></div>
      <div data-module="tna-header"></div>
      <div data-module="tna-picture"></div>
      <div data-module="tna-skip-links">
        <a href="#main-content" class="tna-skip-links__link">Jump to main content</a>
      </div>
      <div data-module="tna-tabs"></div>
      <div data-module="tna-text-input"></div>
      <div data-module="tna-textarea-itemised-rows"></div>
      <div class="tna-table-wrapper"></div>
      <div class="tna-table-wrapper">
        <table class="tna-table">
        </table>
      </div>
    `,
};

export const Standard = {
  parameters: {
    chromatic: { disableSnapshot: true },
  },
};
