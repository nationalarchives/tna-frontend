import { wrapHtml } from "../../../../.storybook/nunjucks.js";

const argTypes = {
  items: { control: "object" },
  style: {
    control: "inline-radio",
    options: ["none", "plain", "dashed"],
  },
  spaced: {
    control: "boolean",
  },
  classes: { control: "text" },
};

export default {
  title: "Utilities/Lists/Unordered",
  argTypes,
};

const UnorderedListTemplate = ({ items, style, spaced, classes = "" }) =>
  wrapHtml(
    `<ul class="tna-ul${style ? ` tna-ul--${style}` : ""}${spaced ? " tna-ul--spaced" : ""} ${classes}">${items.reduce(
      (list, item) => `${list}<li>${item}</li>`,
      "",
    )}</ul>`,
    { padded: true },
  );

export const UnorderedList = UnorderedListTemplate.bind({});
UnorderedList.parameters = {
  chromatic: { disableSnapshot: true },
};
UnorderedList.args = {
  items: ["Alpha", "Beta", "Gamma"],
};

export const UnorderedListPlain = UnorderedListTemplate.bind({});
UnorderedListPlain.parameters = {
  chromatic: { disableSnapshot: true },
};
UnorderedListPlain.args = {
  items: ["Alpha", "Beta", "Gamma"],
  style: "plain",
};

export const UnorderedListDashed = UnorderedListTemplate.bind({});
UnorderedListDashed.parameters = {
  chromatic: { disableSnapshot: true },
};
UnorderedListDashed.args = {
  items: ["Alpha", "Beta", "Gamma"],
  style: "dashed",
};

export const UnorderedListSpaced = UnorderedListTemplate.bind({});
UnorderedListSpaced.parameters = {
  chromatic: { disableSnapshot: true },
};
UnorderedListSpaced.args = {
  items: ["Alpha", "Beta", "Gamma"],
  spaced: true,
};

const UnorderedListNestedTemplate = ({ items, style, spaced, classes = "" }) =>
  wrapHtml(
    `<ul class="tna-ul${style ? ` tna-ul--${style}` : ""}${spaced ? " tna-ul--spaced" : ""} ${classes}">${items.reduce(
      (list, item) => `${list}<li>${item}
      <ul>${items.reduce(
        (list2, item2) => `${list2}
        <li>${item2}
          <ul>${items.reduce(
            (list3, item3) => `${list3}
            <li>${item3}
              <ul>${items.reduce(
                (list4, item4) => `${list4}
                <li>${item4}</li>`,
                "",
              )}</ul>
            </li>`,
            "",
          )}</ul>
        </li>`,
        "",
      )}</ul>
    </li>`,
      "",
    )}</ul>`,
    { padded: true },
  );
export const UnorderedListNested = UnorderedListNestedTemplate.bind({});
UnorderedListNested.parameters = {
  chromatic: { disableSnapshot: true },
};
UnorderedListNested.args = {
  items: ["Alpha", "Beta"],
};

const UnorderedListNestedClasslessChildrenTemplate = ({
  style,
  spaced,
  classes = "",
}) =>
  wrapHtml(
    `<ul class="tna-ul${style ? ` tna-ul--${style}` : ""}${spaced ? " tna-ul--spaced" : ""} ${classes}">
  <li>&lt;html&gt;
    <ul>
      <li>&lt;head&gt;
        <ul>
          <li>pageTitle</li>
          <li>headIcons</li>
          <li>head</li>
          <li>stylesheets</li>
        </ul>
      </li>
      <li>&lt;body&gt;
        <ul>
          <li>bodyStart
            <ul>
              <li>cookies</li>
              <li>SkipLinks</li>
            </ul>
          </li>
          <li>header</li>
          <li>main
            <ul>
              <li>beforeContent</li>
              <li>&lt;main&gt;
                <ul>
                  <li>content</li>
                </ul>
              </li>
              <li>afterContent</li>
            </ul>
          </li>
          <li>footer</li>
          <li>bodyEnd</li>
        </ul>
      </li>
    </ul>
  </li>
</ul>`,
    { padded: true },
  );
export const UnorderedListNestedClasslessChildren =
  UnorderedListNestedClasslessChildrenTemplate.bind({});
UnorderedListNestedClasslessChildren.parameters = {
  chromatic: { disableSnapshot: true },
};
