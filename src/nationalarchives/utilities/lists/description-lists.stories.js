import { wrapHtml } from "../../../../.storybook/nunjucks.js";

const argTypes = {
  items: { control: "object" },
  style: {
    control: "inline-radio",
    options: ["none", "zebra", "lined"],
  },
  stacked: {
    control: "boolean",
  },
  classes: { control: "text" },
};

export default {
  title: "Utilities/Lists/Description",
  argTypes,
};

const DescriptionListTemplate = ({ items, style, stacked, classes = "" }) =>
  wrapHtml(
    `<dl class="tna-dl${style ? ` tna-dl--${style}` : ""}${stacked ? " tna-dl--stacked" : ""}${
      items.some((item) => item.icon) ? " tna-dl--icon-padding" : ""
    } ${classes}">${items.reduce(
      (list, item) => `${list}
    <dt>
      ${
        item.iconSvg
          ? `<span class="tna-dl--icon">${item.iconSvg}</span>`
          : item.icon
            ? `<i class="tna-dl--icon fa-solid fa-${item.icon} fa-fw" aria-hidden="true"></i>`
            : ""
      }
      ${item.title}
    </dt>
    ${
      Array.isArray(item.description)
        ? item.description.reduce(
            (descriptions, description) =>
              `${descriptions}<dd>${description}</dd>`,
            "",
          )
        : `<dd>${item.description}</dd>`
    }`,
      "",
    )}
</dl>`,
    { padded: true },
  );

export const DescriptionList = DescriptionListTemplate.bind({});
DescriptionList.parameters = {
  chromatic: { disableSnapshot: true },
};
DescriptionList.args = {
  items: [
    { title: "Alpha", description: "Lorem ipsum" },
    { title: "Beta", description: "Lorem ipsum" },
    { title: "Gamma", description: "Lorem ipsum" },
    { title: "Delta", description: "Lorem ipsum" },
    { title: "Epsilon", description: "Lorem ipsum" },
  ],
};

export const ZebraDescriptionList = DescriptionListTemplate.bind({});
ZebraDescriptionList.parameters = {
  chromatic: { disableSnapshot: true },
};
ZebraDescriptionList.args = {
  items: [
    { title: "Alpha", description: "Lorem ipsum" },
    { title: "Beta", description: "Lorem ipsum" },
    { title: "Gamma", description: "Lorem ipsum" },
    { title: "Delta", description: "Lorem ipsum" },
    { title: "Epsilon", description: "Lorem ipsum" },
  ],
  style: "zebra",
};

export const LinedDescriptionList = DescriptionListTemplate.bind({});
LinedDescriptionList.parameters = {
  chromatic: { disableSnapshot: true },
};
LinedDescriptionList.args = {
  items: [
    { title: "Alpha", description: "Lorem ipsum" },
    { title: "Beta", description: "Lorem ipsum" },
    { title: "Gamma", description: "Lorem ipsum" },
    { title: "Delta", description: "Lorem ipsum" },
    { title: "Epsilon", description: "Lorem ipsum" },
  ],
  style: "lined",
};

export const DescriptionListWithIcons = DescriptionListTemplate.bind({});
DescriptionListWithIcons.parameters = {
  chromatic: { disableSnapshot: true },
};
DescriptionListWithIcons.args = {
  items: [
    {
      title: "Held by",
      description: "The National Archives, Kew",
      icon: "landmark",
    },
    { title: "Date", description: "1972&ndash;1979", icon: "calendar" },
    { title: "Reference", description: "LC 4", icon: "database" },
    {
      title: "Status",
      description: "Downloadable",
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="24"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 96C352 78.3 337.7 64 320 64C302.3 64 288 78.3 288 96L288 306.7L246.6 265.3C234.1 252.8 213.8 252.8 201.3 265.3C188.8 277.8 188.8 298.1 201.3 310.6L297.3 406.6C309.8 419.1 330.1 419.1 342.6 406.6L438.6 310.6C451.1 298.1 451.1 277.8 438.6 265.3C426.1 252.8 405.8 252.8 393.3 265.3L352 306.7L352 96zM160 384C124.7 384 96 412.7 96 448L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 448C544 412.7 515.3 384 480 384L433.1 384L376.5 440.6C345.3 471.8 294.6 471.8 263.4 440.6L206.9 384L160 384zM464 440C477.3 440 488 450.7 488 464C488 477.3 477.3 488 464 488C450.7 488 440 477.3 440 464C440 450.7 450.7 440 464 440z"/></svg>',
    },
  ],
};

export const ZebraDescriptionListWithIcons = DescriptionListTemplate.bind({});
ZebraDescriptionListWithIcons.parameters = {
  chromatic: { disableSnapshot: true },
};
ZebraDescriptionListWithIcons.args = {
  items: [
    {
      title: "Held by",
      description: "The National Archives, Kew",
      icon: "landmark",
    },
    { title: "Date", description: "1972&ndash;1979", icon: "calendar" },
    { title: "Reference", description: "LC 4", icon: "database" },
    {
      title: "Status",
      description: "Downloadable",
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="24"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 96C352 78.3 337.7 64 320 64C302.3 64 288 78.3 288 96L288 306.7L246.6 265.3C234.1 252.8 213.8 252.8 201.3 265.3C188.8 277.8 188.8 298.1 201.3 310.6L297.3 406.6C309.8 419.1 330.1 419.1 342.6 406.6L438.6 310.6C451.1 298.1 451.1 277.8 438.6 265.3C426.1 252.8 405.8 252.8 393.3 265.3L352 306.7L352 96zM160 384C124.7 384 96 412.7 96 448L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 448C544 412.7 515.3 384 480 384L433.1 384L376.5 440.6C345.3 471.8 294.6 471.8 263.4 440.6L206.9 384L160 384zM464 440C477.3 440 488 450.7 488 464C488 477.3 477.3 488 464 488C450.7 488 440 477.3 440 464C440 450.7 450.7 440 464 440z"/></svg>',
    },
  ],
  style: "zebra",
};

export const LinedDescriptionListWithIcons = DescriptionListTemplate.bind({});
LinedDescriptionListWithIcons.parameters = {
  chromatic: { disableSnapshot: true },
};
LinedDescriptionListWithIcons.args = {
  items: [
    {
      title: "Held by",
      description: "The National Archives, Kew",
      icon: "landmark",
    },
    { title: "Date", description: "1972&ndash;1979", icon: "calendar" },
    { title: "Reference", description: "LC 4", icon: "database" },
    {
      title: "Status",
      description: "Downloadable",
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="24"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 96C352 78.3 337.7 64 320 64C302.3 64 288 78.3 288 96L288 306.7L246.6 265.3C234.1 252.8 213.8 252.8 201.3 265.3C188.8 277.8 188.8 298.1 201.3 310.6L297.3 406.6C309.8 419.1 330.1 419.1 342.6 406.6L438.6 310.6C451.1 298.1 451.1 277.8 438.6 265.3C426.1 252.8 405.8 252.8 393.3 265.3L352 306.7L352 96zM160 384C124.7 384 96 412.7 96 448L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 448C544 412.7 515.3 384 480 384L433.1 384L376.5 440.6C345.3 471.8 294.6 471.8 263.4 440.6L206.9 384L160 384zM464 440C477.3 440 488 450.7 488 464C488 477.3 477.3 488 464 488C450.7 488 440 477.3 440 464C440 450.7 450.7 440 464 440z"/></svg>',
    },
  ],
  style: "lined",
};

export const ComplexDescriptionList = DescriptionListTemplate.bind({});
ComplexDescriptionList.parameters = {
  chromatic: { disableSnapshot: true },
};
ComplexDescriptionList.args = {
  items: [
    { title: "Alpha", description: "Lorem ipsum" },
    { title: "Beta", description: "Lorem ipsum" },
    {
      title: "Gamma",
      description: ["Lorem ipsum 1", "Lorem ipsum 2", "Lorem ipsum 3"],
    },
    {
      title: "Delta",
      description: ["Lorem ipsum 1", "Lorem ipsum 2", "Lorem ipsum 3"],
    },
    { title: "Epsilon", description: ["Lorem ipsum 1", "Lorem ipsum 2"] },
    { title: "Zeta", description: "Lorem ipsum" },
    { title: "Eta", description: ["Lorem ipsum 1", "Lorem ipsum 2"] },
  ],
};
