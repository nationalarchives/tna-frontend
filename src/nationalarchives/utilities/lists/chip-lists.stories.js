import { wrapHtml } from "../../../../.storybook/nunjucks.js";

const argTypes = {
  items: { control: "object" },
  classes: { control: "text" },
};

export default {
  title: "Utilities/Lists/Chips",
  argTypes,
};

const ChipListTemplate = ({ items, plain, classes = "" }) =>
  wrapHtml(
    `<dl class="tna-dl-chips${plain ? " tna-dl-chips--plain" : ""} ${classes}">${items.reduce(
      (list, item) => `${list}
    <dt>${item.title}</dt>
    <dd>
      <${item.href ? "a" : "span"} class="tna-dl-chips__item">
        ${item.iconSvg ? `<span class="tna-chip__icon">${item.iconSvg}</span>` : item.icon ? `<i class="tna-chip__icon fa-solid fa-${item.icon}" aria-hidden="true"></i>` : ""}
        ${item.text}
      </${item.href ? "a" : "span"}>
    </dd>`,
      "",
    )}</dl>`,
    { padded: true },
  );
export const ChipList = ChipListTemplate.bind({});
ChipList.parameters = {
  chromatic: { disableSnapshot: true },
};
ChipList.args = {
  items: [
    { title: "Published", text: "Saturday 28 June 2014", icon: "calendar" },
    { title: "Author", text: "James Cronan", icon: "user", href: "#" },
    { title: "Category", text: "Records and research", href: "#" },
    { title: "Comments", text: "3 comments" },
    {
      title: "Updated",
      text: "2 days ago",
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="24"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M155.7 160C170.3 150.8 180 134.5 180 116C180 87.3 156.7 64 128 64C99.3 64 76 87.3 76 116C76 132.7 83.8 147.5 96 157L96 576L160 576L160 512L533.6 512C548.2 512 560 500.2 560 485.6C560 481.9 559.2 478.3 557.7 474.9L496 336L557.7 197.1C559.2 193.7 560 190.1 560 186.4C560 171.8 548.2 160 533.6 160L155.7 160z"/></svg>',
    },
    {
      title: "Media",
      text: "Printable",
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="24"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L405.5 64C422.5 64 438.8 70.7 450.8 82.7L493.3 125.2C505.3 137.2 512 153.5 512 170.5L512 208L128 208L128 128zM64 320C64 284.7 92.7 256 128 256L512 256C547.3 256 576 284.7 576 320L576 416C576 433.7 561.7 448 544 448L512 448L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 448L96 448C78.3 448 64 433.7 64 416L64 320zM192 480L192 512L448 512L448 416L192 416L192 480zM520 336C520 322.7 509.3 312 496 312C482.7 312 472 322.7 472 336C472 349.3 482.7 360 496 360C509.3 360 520 349.3 520 336z"/></svg>',
      href: "#",
    },
  ],
};
export const PlainChipList = ChipListTemplate.bind({});
PlainChipList.parameters = {
  chromatic: { disableSnapshot: true },
};
PlainChipList.args = {
  items: [
    { title: "Published", text: "Saturday 28 June 2014", icon: "calendar" },
    { title: "Author", text: "James Cronan", icon: "user", href: "#" },
    { title: "Category", text: "Records and research", href: "#" },
    { title: "Comments", text: "3 comments" },
    {
      title: "Updated",
      text: "2 days ago",
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="24"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M155.7 160C170.3 150.8 180 134.5 180 116C180 87.3 156.7 64 128 64C99.3 64 76 87.3 76 116C76 132.7 83.8 147.5 96 157L96 576L160 576L160 512L533.6 512C548.2 512 560 500.2 560 485.6C560 481.9 559.2 478.3 557.7 474.9L496 336L557.7 197.1C559.2 193.7 560 190.1 560 186.4C560 171.8 548.2 160 533.6 160L155.7 160z"/></svg>',
    },
    {
      title: "Media",
      text: "Printable",
      iconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" height="24"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L405.5 64C422.5 64 438.8 70.7 450.8 82.7L493.3 125.2C505.3 137.2 512 153.5 512 170.5L512 208L128 208L128 128zM64 320C64 284.7 92.7 256 128 256L512 256C547.3 256 576 284.7 576 320L576 416C576 433.7 561.7 448 544 448L512 448L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 448L96 448C78.3 448 64 433.7 64 416L64 320zM192 480L192 512L448 512L448 416L192 416L192 480zM520 336C520 322.7 509.3 312 496 312C482.7 312 472 322.7 472 336C472 349.3 482.7 360 496 360C509.3 360 520 349.3 520 336z"/></svg>',
      href: "#",
    },
  ],
  plain: true,
};
