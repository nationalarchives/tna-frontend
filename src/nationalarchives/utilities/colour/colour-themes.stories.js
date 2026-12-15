import { renderInlineString } from "../../../../.storybook/nunjucks.js";
import Accordion from "../../components/accordion/template.njk?raw";
import Breadcrumbs from "../../components/breadcrumbs/template.njk?raw";
import Button from "../../components/button/template.njk?raw";
import Card from "../../components/card/template.njk?raw";
import Checkboxes from "../../components/checkboxes/template.njk?raw";
import ErrorSummary from "../../components/error-summary/template.njk?raw";
import Footer from "../../components/footer/template.njk?raw";
import Gallery from "../../components/gallery/template.njk?raw";
import GlobalHeader from "../../components/global-header/template.njk?raw";
import Hero from "../../components/hero/template.njk?raw";
import IndexGrid from "../../components/index-grid/template.njk?raw";
import NotificationBanner from "../../components/notification-banner/template.njk?raw";
import Pagination from "../../components/pagination/template.njk?raw";
import PhaseBanner from "../../components/phase-banner/template.njk?raw";
import Picture from "../../components/picture/template.njk?raw";
import Radios from "../../components/radios/template.njk?raw";
import SearchField from "../../components/search-field/template.njk?raw";
import Select from "../../components/select/template.njk?raw";
import SkipLinks from "../../components/skip-links/template.njk?raw";
import Table from "../../components/table/template.njk?raw";
import Tabs from "../../components/tabs/template.njk?raw";
import TextInput from "../../components/text-input/template.njk?raw";
import Textarea from "../../components/textarea/template.njk?raw";
import Warning from "../../components/warning/template.njk?raw";

const argTypes = {
  theme: {
    control: "radio",
    options: ["system", "light", "dark"],
  },
  accent: {
    control: "radio",
    options: ["none", "yellow", "pink", "orange", "green", "blue"],
  },
  direction: {
    control: "radio",
    options: ["ltr", "rtl"],
  },
};

export default {
  title: "Utilities/Colours/Themes",
  argTypes,
};

const Template = ({ theme, accent, direction }) => {
  const tnaTemplateClasses = ["tna-template"];
  const tnaTemplateBodyClasses = ["tna-template__body"];

  if (theme === "light") {
    tnaTemplateClasses.push("tna-template--light-theme");
  } else if (theme === "dark") {
    tnaTemplateClasses.push("tna-template--dark-theme");
  } else if (theme === "high-contrast") {
    tnaTemplateClasses.push(
      "tna-template--light-theme",
      "tna-template--high-contrast-theme",
    );
  } else if (theme === "dark high-contrast") {
    tnaTemplateClasses.push(
      "tna-template--dark-theme",
      "tna-template--high-contrast-theme",
    );
  }

  if (accent) {
    tnaTemplateClasses.push(`tna-template--${accent}-accent`);
  }

  const cardDefaultOptions = {
    supertitle: "Card supertitle",
    title: "Card title",
    headingLevel: 3,
    headingSize: "s",
    href: "#",
    imageSrc:
      "https://www.nationalarchives.gov.uk/wp-content/uploads/2024/12/tna-building-800px.jpg",
    imageAlt: "The National Archives office",
    imageWidth: 600,
    imageHeight: 400,
    label: "New",
    body: "<p>Card body</p>",
    actions: [
      {
        text: "Card action",
        href: "#",
        title: "Go and do the card action",
      },
    ],
  };

  return `<div class="${tnaTemplateClasses.join(" ")}"${direction === "rtl" ? ' dir="rtl"' : ""}>
  <div class="${tnaTemplateBodyClasses.join(" ")}">
    ${renderInlineString(SkipLinks, {
      params: {
        href: "main-content",
        items: [
          {
            text: "Skip to headings section",
            href: "headings",
          },
          {
            text: "Skip to forms section",
            href: "forms",
          },
        ],
      },
    })}
    ${renderInlineString(PhaseBanner, {
      params: {
        phase: "beta",
        message:
          'This is a new service - <a href="#">give us your feedback</a> to help improve it.',
        classes: "tna-block-accent",
      },
    })}
    ${renderInlineString(GlobalHeader, {
      params: {
        defaultContent: true,
      },
    })}
    <div class="tna-container">
      ${renderInlineString(Breadcrumbs, {
        params: {
          items: [
            {
              text: "Alpha",
              href: "#/alpha",
            },
            {
              text: "Beta",
              href: "#/beta",
            },
            {
              text: "Gamma",
              href: "#/gamma",
            },
            {
              text: "Delta",
              href: "#/delta",
            },
            {
              text: "Epsilon",
              href: "#/epsilon",
            },
          ],
          classes: "tna-column tna-column--full tna-!--padding-block-s",
        },
      })}
    </div>
    <main class="tna-main" id="main-content">
      <div class="tna-container tna-!--padding-block-start-s tna-!--padding-block-end-m">
        <div class="tna-column tna-column--width-2-3 tna-column--width-5-6-medium tna-column--full-small tna-column--full-tiny">
          ${renderInlineString(NotificationBanner, {
            params: {
              text: "This is a notification banner",
            },
          })}
        </div>
      </div>
      ${
        renderInlineString(Hero, {
          params: {
            title: "Title",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            imageSrc:
              "https://www.nationalarchives.gov.uk/wp-content/uploads/2024/12/tna-building-800px.jpg",
            imageAlt: "The National Archives office",
            imageWidth: 600,
            imageHeight: 400,
            imageCaption: "An interesting photo by a famous photographer ©2023",
          },
        })
        /* eslint-disable-next-line no-secrets/no-secrets */
      }
      <div class="tna-container tna-section">
        <div class="tna-column tna-column--width-2-3 tna-column--full-small tna-column--full-tiny">
          <hgroup class="tna-hgroup-l">
            <p class="tna-hgroup__supertitle">TNA colour theme</p>
            <h2 class="tna-hgroup__title">Heading</h2>
          </hgroup>
          <p>This is some body text <a href="#">link</a>.</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
          <p>Donec ac tellus in dui rutrum maximus. Aliquam vel euismod eros. Integer ut magna velit. Fusce sed dui sit amet metus eleifend dictum quis vitae mi. Aenean sagittis euismod purus, in accumsan metus venenatis nec. Nullam nec velit felis. Sed nec felis eu nisl varius dictum eu quis nisl.</p>
          <p>Donec dapibus est arcu, vel pellentesque risus pellentesque eget.</p>
          <ul class="tna-ul">
            <li>Alpha</li>
            <li>Beta</li>
            <li>Gamma</li>
          </ul>
          <div class="tna-button-group">
            ${renderInlineString(Button, {
              params: {
                text: "Primary button",
                href: "#",
              },
            })}
            ${renderInlineString(Button, {
              params: {
                text: "Accent button",
                href: "#",
                accent: true,
              },
            })}
            ${renderInlineString(Button, {
              params: {
                text: "Explore the collection",
                href: "#",
                icon: "map-location-dot",
              },
            })}
            ${renderInlineString(Button, {
              params: {
                text: "Plain button",
                plain: true,
              },
            })}
          </div>
        </div>
        <div class="tna-column tna-column--no-padding tna-column--width-1-3 tna-column--full-medium tna-column--full-small tna-column--full-tiny">
          <div class="tna-container tna-container--nested">
            <div class="tna-column tna-column--full tna-column--width-1-2-medium tna-column--width-1-2-small tna-!--margin-block-m tna-!--no-margin-block-start-large">
              <div class="tna-aside tna-block-contrast">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
                <div class="tna-button-group">
                  ${renderInlineString(Button, {
                    params: {
                      text: "Accent button",
                      href: "#",
                      accent: true,
                    },
                  })}
                </div>
              </div>
            </div>
            <div class="tna-column tna-column--full tna-column--width-1-2-medium tna-column--width-1-2-small tna-!--margin-block-m tna-!--no-margin-block-start-large tna-!--no-margin-block-end-large">
              <div class="tna-aside tna-block-accent">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
                <div class="tna-button-group">
                  ${
                    renderInlineString(Button, {
                      params: {
                        text: "Primary button",
                        href: "#",
                      },
                    })
                    /* eslint-disable-next-line no-secrets/no-secrets */
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr>
      <div id="headings" class="tna-container tna-section">
        <div class="tna-column tna-column--full">
          <h1 class="tna-heading-xl">
            This is a heading (XL)
          </h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
          <h2 class="tna-heading-l">
            This is a heading (L)
          </h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
          <h3 class="tna-heading-m">
            This is a heading (M)
          </h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
          <h4 class="tna-heading-s">
            This is a heading (S)
          </h4>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
          <hgroup class="tna-hgroup-xl">
            <p class="tna-hgroup__supertitle">Supertitle</p>
            <h2 class="tna-hgroup__title">This is a heading (XL)</h2>
          </hgroup>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
          <hgroup class="tna-hgroup-l">
            <p class="tna-hgroup__supertitle">Supertitle</p>
            <h2 class="tna-hgroup__title">This is a heading (L)</h2>
          </hgroup>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
          <hgroup class="tna-hgroup-m">
            <p class="tna-hgroup__supertitle">Supertitle</p>
            <h2 class="tna-hgroup__title">This is a heading (M)</h2>
          </hgroup>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
          <hgroup class="tna-hgroup-s">
            <p class="tna-hgroup__supertitle">Supertitle</p>
            <h2 class="tna-hgroup__title">This is a heading (S)</h2>
          </hgroup>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
          <p class="tna-large-paragraph">Large paragraph. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vel tincidunt velit, a molestie turpis. Sed odio libero, sodales eleifend lorem sit amet, feugiat consequat nibh.</p>
          <p class="tna-scene-setter">
            We are the official archive of England and Wales. Discover 1,000 years of history through <a href="#">fascinating stories</a> from the past or <a href="#">start your own research</a> and <a href="#">search our catalogue</a> of 32 million records. <a href="#">Plan a visit</a> to access original historic documents from our collections then enjoy the grounds, café, and <a href="#">free exhibitions</a>.
          </p>
          <div class="tna-blockquote">
            <blockquote class="tna-blockquote__quote">
              <p>A common mistake that people make when trying to design something completely foolproof is to underestimate the ingenuity of complete fools.</p>
            </blockquote>
            <p class="tna-blockquote__attribution">Douglas Adams, <cite class="tna-blockquote__citation">Mostly Harmless</cite></p>
          </div>
          <h2 class="tna-heading-m">
            <a href="#">Researching with The National Archives</a>
          </h2>
          <p>Lorem ipsum <a href="#">link</a></p>
          <hgroup class="tna-hgroup-m">
            <p class="tna-hgroup__supertitle">Supertitle</p>
            <h2 class="tna-hgroup__title">
              <a href="#">Researching with The National Archives</a>
            </h2>
          </hgroup>
          <p>Lorem ipsum <a href="#">link</a></p>
        </div>
        <div class="tna-column tna-column--width-1-3 tna-column--full-small tna-column--full-tiny tna-!--margin-block-start-m">
          <h3 class="tna-heading-m">
            Descriptions
          </h3>
          <dl class="tna-dl">
            <dt>Alpha</dt>
            <dd>Lorem ipsum</dd>
            <dt>Beta</dt>
            <dd>Lorem ipsum</dd>
            <dt>Gamma</dt>
            <dd>Lorem ipsum</dd>
          </dl>
        </div>
        <div class="tna-column tna-column--width-1-3 tna-column--full-small tna-column--full-tiny tna-!--margin-block-start-m">
          <h3 class="tna-heading-m">
            Descriptions
          </h3>
          <dl class="tna-dl tna-dl--plain">
            <dt>Alpha</dt>
            <dd>Lorem ipsum</dd>
            <dt>Beta</dt>
            <dd>Lorem ipsum</dd>
            <dt>Gamma</dt>
            <dd>Lorem ipsum</dd>
          </dl>
        </div>
        <div class="tna-column tna-column--width-1-3 tna-column--full-small tna-column--full-tiny tna-!--margin-block-start-m">
          <h3 class="tna-heading-m">
            Descriptions
          </h3>
          <dl class="tna-dl tna-dl--stacked">
            <dt>Alpha</dt>
            <dd>Lorem ipsum</dd>
            <dt>Beta</dt>
            <dd>Lorem ipsum</dd>
            <dt>Gamma</dt>
            <dd>Lorem ipsum</dd>
          </dl>
        </div>
        <div class="tna-column tna-column--width-1-3 tna-column--full-small tna-column--full-tiny tna-!--margin-block-start-m">
          <h3 class="tna-heading-m">
            Descriptions
          </h3>
          <dl class="tna-dl tna-dl--stacked tna-dl--plain">
            <dt>Alpha</dt>
            <dd>Lorem ipsum</dd>
            <dt>Beta</dt>
            <dd>Lorem ipsum</dd>
            <dt>Gamma</dt>
            <dd>Lorem ipsum</dd>
          </dl>
        </div>
        <div class="tna-column tna-column--width-2-3 tna-column--full-small tna-column--full-tiny tna-!--margin-block-start-m">
          <h3 class="tna-heading-m">
            Descriptions
          </h3>
          <dl class="tna-dl tna-dl--icon-padding ">
            <dt>
              <i class="fa-solid fa-landmark" aria-hidden="true"></i>
              Held by
            </dt>
            <dd>The National Archives, Kew</dd>
            <dt>
              <i class="fa-solid fa-calendar" aria-hidden="true"></i>
              Date
            </dt>
            <dd>1972–1979</dd>
            <dt>
              <i class="fa-solid fa-database" aria-hidden="true"></i>
              Reference
            </dt>
            <dd>LC 4</dd>
          </dl>
        </div>
        <div class="tna-column tna-column--full tna-!--margin-block-start-m">
          <h2 class="tna-heading-l">
            Categories
          </h2>
          <dl class="tna-dl-chips">
            <dt>Published</dt>
            <dd>
              <span class="tna-dl-chips__item">
                <i class="fa-solid fa-calendar"></i>
                2014
              </span>
            </dd>
            <dt>Author</dt>
            <dd>
              <a href="#" class="tna-dl-chips__item">
                <i class="fa-solid fa-user"></i>
                James
              </a>
            </dd>
            <dt>Category</dt>
            <dd>
              <a href="#" class="tna-dl-chips__item">
                Research
              </a>
            </dd>
            <dt>Comments</dt>
            <dd>
              <span class="tna-dl-chips__item">
                3 comments
              </span>
            </dd>
          </dl>
          <dl class="tna-dl-chips tna-dl-chips--plain">
            <dt>Published</dt>
            <dd>
              <span class="tna-dl-chips__item">
                <i class="fa-solid fa-calendar"></i>
                2014
              </span>
            </dd>
            <dt>Author</dt>
            <dd>
              <a href="#" class="tna-dl-chips__item">
                <i class="fa-solid fa-user"></i>
                James
              </a>
            </dd>
            <dt>Category</dt>
            <dd>
              <a href="#" class="tna-dl-chips__item">
                Research
              </a>
            </dd>
            <dt>Comments</dt>
            <dd>
              <span class="tna-dl-chips__item">
                3 comments
              </span>
            </dd>
          </dl>
          ${renderInlineString(Warning, {
            params: {
              body: "Please note this page references hunger strikes and force feeding, which some people may find upsetting.",
            },
          })}
          ${renderInlineString(Table, {
            params: {
              id: "table-example-3",
              caption:
                "Browsers used to access nationalarchives.gov.uk from January to November 2026.",
              firstColumnHeader: true,
              expandableInitialRows: 5,
              head: [
                { text: "Browser" },
                { text: "Users", numeric: true },
                { text: "Users (percentage)", numeric: true },
              ],
              body: [
                [
                  { text: "Chrome" },
                  { text: "3,491,340", numeric: true },
                  { text: "58.99%", numeric: true },
                ],
                [
                  { text: "Safari" },
                  { text: "1,665,098", numeric: true },
                  { text: "28.13%", numeric: true },
                ],
                [
                  { text: "Edge" },
                  { text: "381,575", numeric: true },
                  { text: "6.45%", numeric: true },
                ],
                [
                  { text: "Samsung Internet" },
                  { text: "185,211", numeric: true },
                  { text: "3.13%", numeric: true },
                ],
                [
                  { text: "Firefox" },
                  { text: "76,543", numeric: true },
                  { text: "1.29%", numeric: true },
                ],
                [
                  { text: "Android Webview" },
                  { text: "49,475", numeric: true },
                  { text: "0.84%", numeric: true },
                ],
                [
                  { text: "Safari (in-app)" },
                  { text: "26,313", numeric: true },
                  { text: "0.44%", numeric: true },
                ],
                [
                  { text: "Opera" },
                  { text: "16,751", numeric: true },
                  { text: "0.28%", numeric: true },
                ],
                [
                  { text: "Amazon Silk" },
                  { text: "10,587", numeric: true },
                  { text: "0.18%", numeric: true },
                ],
                [
                  { text: "(not set)" },
                  { text: "9,119", numeric: true },
                  { text: "0.15%", numeric: true },
                ],
                [
                  { text: "Mozilla Compatible Agent" },
                  { text: "3,414", numeric: true },
                  { text: "0.06%", numeric: true },
                ],
                [
                  { text: "YaBrowser" },
                  { text: "1,608", numeric: true },
                  { text: "0.03%", numeric: true },
                ],
                [
                  { text: "UC Browser" },
                  { text: "1,354", numeric: true },
                  { text: "0.02%", numeric: true },
                ],
                [
                  { text: "Internet Explorer" },
                  { text: "947", numeric: true },
                  { text: "0.02%", numeric: true },
                ],
                [
                  { text: "Phoenix Browser" },
                  { text: "212", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Whale Browser" },
                  { text: "173", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Aloha Browser" },
                  { text: "171", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Android Browser" },
                  { text: "107", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Android Runtime" },
                  { text: "85", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "DuckDuckGo Browser" },
                  { text: "58", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Seznam" },
                  { text: "57", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Meta Quest Browser" },
                  { text: "52", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Vivaldi" },
                  { text: "52", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Puffin" },
                  { text: "11", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Nintendo Browser" },
                  { text: "9", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "PaleMoon" },
                  { text: "9", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Iron" },
                  { text: "5", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Opera Mini" },
                  { text: "4", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "SeaMonkey" },
                  { text: "4", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Waterfox" },
                  { text: "4", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Maxthon" },
                  { text: "3", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "BrowserNG" },
                  { text: "2", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Mozilla" },
                  { text: "2", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Galeon" },
                  { text: "1", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Lynx" },
                  { text: "1", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
                [
                  { text: "Playstation 4" },
                  { text: "1", numeric: true },
                  { text: "Less than 0.01%", numeric: true },
                ],
              ],
              foot: [
                [
                  { text: "Total" },
                  { text: "100", numeric: true },
                  { text: "100%", numeric: true },
                ],
              ],
            },
          })}
          <h2 class="tna-heading-l">
            Accordion
          </h2>
          ${renderInlineString(Accordion, {
            params: {
              items: [
                {
                  title: "Alpha",
                  text: "Content",
                },
                {
                  title: "Beta",
                  body: "<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla dignissim vehicula magna, et hendrerit quam iaculis a. Mauris in ultricies enim. Donec bibendum est leo, sed dapibus mauris facilisis vitae.</p><p>Quisque hendrerit condimentum nisl, non volutpat ex eleifend at. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Morbi id suscipit felis, sed tincidunt arcu. Etiam vel blandit diam, vitae commodo mi. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla blandit mi vel rhoncus aliquam.</p><p>Pellentesque ultrices bibendum nibh, sit amet ornare turpis efficitur id. Aenean ullamcorper neque eget justo sagittis, rutrum ultrices urna varius. Mauris sodales a lorem at sodales.</p>",
                },
                {
                  title: "Gamma",
                  body: `<ul class="tna-ul">
                    <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                    <li>Nulla dignissim vehicula magna, et hendrerit quam iaculis a. Mauris in ultricies enim.</li>
                    <li>Donec bibendum est leo, sed dapibus mauris facilisis vitae.</li>
                    <li>Quisque hendrerit condimentum nisl, non volutpat ex eleifend at. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Morbi id suscipit felis, sed tincidunt arcu. Etiam vel blandit diam, vitae commodo mi.</li>
                  </ul>`,
                },
                {
                  title: "Delta",
                  body: renderInlineString(Table, {
                    params: {
                      id: "sample-table",
                      caption: "Sample table",
                      head: [
                        {
                          text: "Year",
                        },
                        {
                          text: "Chinese zodiac sign",
                        },
                        {
                          text: "Records added",
                        },
                        {
                          text: "Size (megabytes)",
                        },
                      ],
                      body: [
                        [
                          { text: "2024" },
                          { text: "Dragon" },
                          { text: "100" },
                          { text: "50" },
                        ],
                        [
                          { text: "2023" },
                          { text: "Rabbit" },
                          { text: "150" },
                          { text: "75" },
                        ],
                        [
                          { text: "2022" },
                          { text: "Tiger" },
                          { text: "200" },
                          { text: "100" },
                        ],
                      ],
                    },
                  }),
                },
              ],
              group: "group-1",
            },
          })}
        </div>
      </div>
      <hr>
      <div class="tna-container tna-section">
        <div class="tna-column tna-column--full">
          <p>Lorem ipsum</p>
          <p class="tna-!--no-margin-block-start">Lorem ipsum (tna-!--no-margin-block-start)</p>
          <p class="tna-!--margin-block-start-xs">Lorem ipsum (tna-!--margin-block-start-xs)</p>
          <p class="tna-!--margin-block-start-s">Lorem ipsum (tna-!--margin-block-start-s)</p>
          <p class="tna-!--margin-block-start-m">Lorem ipsum (tna-!--margin-block-start-m)</p>
          <p class="tna-!--margin-block-start-l">Lorem ipsum (tna-!--margin-block-start-l)</p>
          <p class="tna-!--margin-block-start-xl">Lorem ipsum (tna-!--margin-block-start-xl)</p>
        </div>
      </div>
      ${renderInlineString(Hero, {
        params: {
          imageSrc:
            "https://www.nationalarchives.gov.uk/wp-content/uploads/2024/12/tna-building-800px.jpg",
          imageAlt: "The National Archives office",
          imageWidth: 600,
          imageHeight: 400,
          imageCaption: "An interesting photo by a famous photographer ©2023",
        },
      })}
      <div class="tna-section tna-!--padding-block-end-s">
        <ul class="tna-container">
          <li class="tna-column tna-column--width-1-3 tna-column--width-1-2-small tna-column--full-tiny">
            ${renderInlineString(Card, {
              params: {
                ...cardDefaultOptions,
                classes: "tna-!--margin-block-end-m",
              },
            })}
          </li>
          <li class="tna-column tna-column--width-1-3 tna-column--width-1-2-small tna-column--full-tiny">
            ${renderInlineString(Card, {
              params: {
                ...cardDefaultOptions,
                style: "contrast",
                classes: "tna-!--margin-block-end-m",
              },
            })}
          </li>
          <li class="tna-column tna-column--width-1-3 tna-column--width-1-2-small tna-column--full-tiny">
            ${renderInlineString(Card, {
              params: {
                ...cardDefaultOptions,
                style: "accent",
                classes: "tna-!--margin-block-end-m",
              },
            })}
          </li>
        </ul>
      </div>
      <hr>
      <div class="tna-section">
        <ul class="tna-container">
          <li class="tna-column tna-column--width-2-3 tna-column--full-medium tna-column--full-small tna-column--full-tiny">
            ${renderInlineString(Card, {
              params: {
                ...cardDefaultOptions,
                horizontal: true,
                classes: "tna-!--margin-block-end-m",
              },
            })}
          </li>
          <li class="tna-column tna-column--width-2-3 tna-column--full-medium tna-column--full-small tna-column--full-tiny">
            ${renderInlineString(Card, {
              params: {
                ...cardDefaultOptions,
                horizontal: true,
                style: "contrast",
                classes: "tna-!--margin-block-end-m",
              },
            })}
          </li>
          <li class="tna-column tna-column--width-2-3 tna-column--full-medium tna-column--full-small tna-column--full-tiny">
            ${renderInlineString(Card, {
              params: {
                ...cardDefaultOptions,
                horizontal: true,
                style: "accent",
              },
            })}
          </li>
        </ul>
      </div>
      <hr>
      <div class="tna-container tna-section">
        <div class="tna-column tna-column--full">
          ${renderInlineString(Tabs, {
            params: {
              title: "Example tabs",
              items: [
                {
                  id: "unique-id-a",
                  title: "Alpha section",
                  body: "<p>Lorem ipsum</p>",
                },
                {
                  id: "unique-id-b",
                  title: "Beta section",
                  body: "<p>Lorem ipsum</p>",
                },
                {
                  id: "unique-id-c",
                  title: "Gamma section",
                  body: "<p>Lorem ipsum</p>",
                },
              ],
              classes: "tna-tabs--demo",
            },
          })}
        </div>
      </div>
      <hr>
      <div class="tna-container tna-section">
        <div class="tna-column tna-column--full">
          ${renderInlineString(Picture, {
            params: {
              src: "https://www.nationalarchives.gov.uk/wp-content/uploads/2024/12/tna-building-800px.jpg",
              alt: "The National Archives office",
              width: 600,
              height: 400,
              caption: "<p>This is a pretty image</p>",
              information: [
                {
                  id: "transcript",
                  title: "Transcript",
                  body: "<p>Lorem ipsum transcript</p>",
                },
                {
                  id: "translation",
                  title: "Translation",
                  body: "<p>Lorem ipsum translation</p>",
                },
              ],
              classes: "tna-picture--demo",
            },
          })}
        </div>
      </div>
      <div class="tna-container">
        <div class="tna-column tna-column--full">
          ${renderInlineString(Gallery, {
            params: {
              title: "My gallery",
              headingLevel: 2,
              text: "Lorem ipsum",
              items: [
                {
                  alt: "Photo 1",
                  width: 600,
                  height: 400,
                  src: "https://picsum.photos/id/50/600/400",
                  description: "This is photo number 1",
                },
                {
                  alt: "Photo 2",
                  width: 400,
                  height: 400,
                  src: "https://picsum.photos/id/51/600/600",
                  description: "This is photo number 2",
                },
                {
                  alt: "Photo 3",
                  width: 400,
                  height: 600,
                  src: "https://picsum.photos/id/52/400/600",
                  description: "This is photo number 3",
                },
              ],
              id: "test-gallery",
              classes: "tna-gallery--demo",
            },
          })}
        </div>
      </div>
      <div class="tna-section">
        ${renderInlineString(IndexGrid, {
          params: {
            title: "My dogs 1",
            headingLevel: 3,
            href: "#",
            items: Array(4)
              .fill({
                ...{
                  href: "#",
                  src: "https://picsum.photos/id/237/800/600",
                  alt: "Photo of a puppy",
                  width: "800",
                  height: "600",
                  title: "Cat",
                  subtitle: "4 photos",
                },
              })
              .map((item, index) => {
                const pseudoRandom = ((index * 29) % 8) + 1;
                return {
                  ...item,
                  href: `#/category-${index}`,
                  title: `Category #${index + 101}`,
                  subtitle: `${pseudoRandom} photos`,
                };
              }),
            columns: 4,
            columnsMedium: 3,
            columnsSmall: 2,
            columnsTiny: 1,
          },
        })}
        <div class="tna-container">
          <div class="tna-column tna-column--full">
            ${renderInlineString(Pagination, {
              params: {
                landmarkLabel: "My dogs 1 results",
                previous: {
                  href: "#",
                },
                items: [
                  {
                    number: 1,
                    href: "#",
                  },
                  {
                    ellipsis: true,
                  },
                  {
                    number: 6,
                    href: "#",
                  },
                  {
                    number: 7,
                    current: true,
                    href: "#",
                  },
                  {
                    number: 8,
                    href: "#",
                  },
                  {
                    ellipsis: true,
                  },
                  {
                    number: 42,
                    href: "#",
                  },
                ],
                next: {
                  href: "#",
                },
                classes: "tna-!--margin-block-start-m",
              },
            })}
            ${renderInlineString(SearchField, {
              params: {
                label: "Catalogue search results",
                headingLevel: 3,
                headingSize: "l",
                id: "search1",
                name: "q",
              },
            })}
            <div class="tna-button-group">
              <a href="#" class="tna-button">Primary button</a>
              <a href="#" class="tna-button tna-button--accent">Accent button</a>
              <a href="" class="tna-button tna-button--solid-hover">Solid hover button</a>
              <a href="" class="tna-button tna-button--plain">Plain button</a>
            </div>
          </div>
        </div>
      </div>
      <div class="tna-section tna-block-tint">
        ${renderInlineString(IndexGrid, {
          params: {
            title: "My dogs 2",
            headingLevel: 3,
            href: "#",
            items: Array(4)
              .fill({
                ...{
                  href: "#",
                  src: "https://picsum.photos/id/237/800/600",
                  alt: "Photo of a puppy",
                  width: "800",
                  height: "600",
                  title: "Cat",
                  subtitle: "4 photos",
                },
              })
              .map((item, index) => {
                const pseudoRandom = ((index * 29) % 8) + 1;
                return {
                  ...item,
                  href: `#/category-${index}`,
                  title: `Category #${index + 101}`,
                  subtitle: `${pseudoRandom} photos`,
                };
              }),
            columns: 4,
            columnsMedium: 3,
            columnsSmall: 2,
            columnsTiny: 1,
          },
        })}
        <div class="tna-container">
          <div class="tna-column tna-column--full">
            ${renderInlineString(Pagination, {
              params: {
                landmarkLabel: "My dogs 2 results",
                previous: {
                  href: "#",
                },
                items: [
                  {
                    number: 1,
                    href: "#",
                  },
                  {
                    ellipsis: true,
                  },
                  {
                    number: 6,
                    href: "#",
                  },
                  {
                    number: 7,
                    current: true,
                    href: "#",
                  },
                  {
                    number: 8,
                    href: "#",
                  },
                  {
                    ellipsis: true,
                  },
                  {
                    number: 42,
                    href: "#",
                  },
                ],
                next: {
                  href: "#",
                },
                classes: "tna-!--margin-block-start-m",
              },
            })}
            ${renderInlineString(SearchField, {
              params: {
                label: "Catalogue search results",
                headingLevel: 3,
                headingSize: "l",
                id: "search2",
                name: "q",
              },
            })}
            <div class="tna-button-group">
              <a href="#" class="tna-button">Primary button</a>
              <a href="#" class="tna-button tna-button--accent">Accent button</a>
              <a href="" class="tna-button tna-button--solid-hover">Solid hover button</a>
              <a href="" class="tna-button tna-button--plain">Plain button</a>
            </div>
          </div>
        </div>
      </div>
      <div class="tna-section tna-block-contrast">
        ${renderInlineString(IndexGrid, {
          params: {
            title: "My dogs 3",
            headingLevel: 3,
            href: "#",
            items: Array(4)
              .fill({
                ...{
                  href: "#",
                  src: "https://picsum.photos/id/237/800/600",
                  alt: "Photo of a puppy",
                  width: "800",
                  height: "600",
                  title: "Cat",
                  subtitle: "4 photos",
                },
              })
              .map((item, index) => {
                const pseudoRandom = ((index * 29) % 8) + 1;
                return {
                  ...item,
                  href: `#/category-${index}`,
                  title: `Category #${index + 101}`,
                  subtitle: `${pseudoRandom} photos`,
                };
              }),
            columns: 4,
            columnsMedium: 3,
            columnsSmall: 2,
            columnsTiny: 1,
          },
        })}
        <div class="tna-container">
          <div class="tna-column tna-column--full">
            ${renderInlineString(Pagination, {
              params: {
                landmarkLabel: "My dogs 3 results",
                previous: {
                  href: "#",
                },
                items: [
                  {
                    number: 1,
                    href: "#",
                  },
                  {
                    ellipsis: true,
                  },
                  {
                    number: 6,
                    href: "#",
                  },
                  {
                    number: 7,
                    current: true,
                    href: "#",
                  },
                  {
                    number: 8,
                    href: "#",
                  },
                  {
                    ellipsis: true,
                  },
                  {
                    number: 42,
                    href: "#",
                  },
                ],
                next: {
                  href: "#",
                },
                classes: "tna-!--margin-block-start-m",
              },
            })}
            ${renderInlineString(SearchField, {
              params: {
                label: "Catalogue search results",
                headingLevel: 3,
                headingSize: "l",
                id: "search3",
                name: "q",
              },
            })}
            <div class="tna-button-group">
              <a href="#" class="tna-button">Primary button</a>
              <a href="#" class="tna-button tna-button--accent">Accent button</a>
              <a href="" class="tna-button tna-button--solid-hover">Solid hover button</a>
              <a href="" class="tna-button tna-button--plain">Plain button</a>
            </div>
          </div>
        </div>
      </div>
      <div class="tna-section tna-block-accent-light">
        ${renderInlineString(IndexGrid, {
          params: {
            title: "My dogs 4",
            headingLevel: 3,
            href: "#",
            items: Array(4)
              .fill({
                ...{
                  href: "#",
                  src: "https://picsum.photos/id/237/800/600",
                  alt: "Photo of a puppy",
                  width: "800",
                  height: "600",
                  title: "Cat",
                  subtitle: "4 photos",
                },
              })
              .map((item, index) => {
                const pseudoRandom = ((index * 29) % 8) + 1;
                return {
                  ...item,
                  href: `#/category-${index}`,
                  title: `Category #${index + 101}`,
                  subtitle: `${pseudoRandom} photos`,
                };
              }),
            columns: 4,
            columnsMedium: 3,
            columnsSmall: 2,
            columnsTiny: 1,
          },
        })}
        <div class="tna-container">
          <div class="tna-column tna-column--full">
            ${renderInlineString(Pagination, {
              params: {
                landmarkLabel: "My dogs 4 results",
                previous: {
                  href: "#",
                },
                items: [
                  {
                    number: 1,
                    href: "#",
                  },
                  {
                    ellipsis: true,
                  },
                  {
                    number: 6,
                    href: "#",
                  },
                  {
                    number: 7,
                    current: true,
                    href: "#",
                  },
                  {
                    number: 8,
                    href: "#",
                  },
                  {
                    ellipsis: true,
                  },
                  {
                    number: 42,
                    href: "#",
                  },
                ],
                next: {
                  href: "#",
                },
                classes: "tna-!--margin-block-start-m",
              },
            })}
            ${renderInlineString(SearchField, {
              params: {
                label: "Catalogue search results",
                headingLevel: 3,
                headingSize: "l",
                id: "search4",
                name: "q",
              },
            })}
            <div class="tna-button-group">
              <a href="#" class="tna-button">Primary button</a>
              <a href="#" class="tna-button tna-button--accent">Accent button</a>
              <a href="" class="tna-button tna-button--solid-hover">Solid hover button</a>
              <a href="" class="tna-button tna-button--plain">Plain button</a>
            </div>
          </div>
        </div>
      </div>
      <div class="tna-section tna-block-accent">
        ${renderInlineString(IndexGrid, {
          params: {
            title: "My dogs 5",
            headingLevel: 3,
            href: "#",
            items: Array(4)
              .fill({
                ...{
                  href: "#",
                  src: "https://picsum.photos/id/237/800/600",
                  alt: "Photo of a puppy",
                  width: "800",
                  height: "600",
                  title: "Cat",
                  subtitle: "4 photos",
                },
              })
              .map((item, index) => {
                const pseudoRandom = ((index * 29) % 8) + 1;
                return {
                  ...item,
                  href: `#/category-${index}`,
                  title: `Category #${index + 101}`,
                  subtitle: `${pseudoRandom} photos`,
                };
              }),
            columns: 4,
            columnsMedium: 3,
            columnsSmall: 2,
            columnsTiny: 1,
          },
        })}
        <div class="tna-container">
          <div class="tna-column tna-column--full">
            ${renderInlineString(Pagination, {
              params: {
                landmarkLabel: "My dogs 5 results",
                previous: {
                  href: "#",
                },
                items: [
                  {
                    number: 1,
                    href: "#",
                  },
                  {
                    ellipsis: true,
                  },
                  {
                    number: 6,
                    href: "#",
                  },
                  {
                    number: 7,
                    current: true,
                    href: "#",
                  },
                  {
                    number: 8,
                    href: "#",
                  },
                  {
                    ellipsis: true,
                  },
                  {
                    number: 42,
                    href: "#",
                  },
                ],
                next: {
                  href: "#",
                },
                classes: "tna-!--margin-block-start-m",
              },
            })}
            ${renderInlineString(SearchField, {
              params: {
                label: "Catalogue search results",
                headingLevel: 3,
                headingSize: "l",
                id: "search5",
                name: "q",
              },
            })}
            <div class="tna-button-group">
              <a href="#" class="tna-button">Primary button</a>
              <a href="#" class="tna-button tna-button--accent">Accent button</a>
              <a href="" class="tna-button tna-button--solid-hover">Solid hover button</a>
              <a href="" class="tna-button tna-button--plain">Plain button</a>
            </div>
          </div>
        </div>
      </div>
      <div id="forms" class="tna-section">
        <div class="tna-container">
          <div class="tna-column tna-column--width-2-3 tna-column--full-small tna-column--full-tiny">
            <form>
              <h2 class="tna-heading tna-heading--l">
                Forms
              </h2>
              ${renderInlineString(ErrorSummary, {
                params: {
                  title: "There is a problem",
                  headingLevel: 2,
                  items: [
                    {
                      text: "Enter a valid email address",
                      href: "#email",
                    },
                  ],
                  disableAutoFocus: true,
                },
              })}
              ${renderInlineString(TextInput, {
                params: {
                  label: "Enter your name",
                  headingLevel: 3,
                  headingSize: "m",
                  id: "name",
                  name: "name",
                  autocomplete: "name",
                },
              })}
              ${renderInlineString(TextInput, {
                params: {
                  label: "Enter your email",
                  headingLevel: 3,
                  headingSize: "m",
                  id: "email",
                  name: "email",
                  autocomplete: "email",
                  error: {
                    text: "Enter a valid email address",
                  },
                },
              })}
              ${renderInlineString(Select, {
                params: {
                  label: "Sort by",
                  headingLevel: 3,
                  headingSize: "m",
                  id: "sort",
                  name: "sort",
                  items: [
                    {
                      text: "Relevance",
                      value: "relevance",
                    },
                    {
                      text: "Date",
                      value: "date",
                    },
                    {
                      text: "Title",
                      value: "title",
                    },
                  ],
                },
              })}
              ${renderInlineString(Radios, {
                params: {
                  label: "Type",
                  headingLevel: 3,
                  headingSize: "m",
                  id: "type",
                  name: "type",
                  items: [
                    {
                      text: "Audio",
                      value: "audio",
                    },
                    {
                      text: "Image",
                      value: "image",
                    },
                    {
                      text: "Video",
                      value: "video",
                    },
                  ],
                },
              })}
              ${renderInlineString(Checkboxes, {
                params: {
                  label: "Categories",
                  headingLevel: 3,
                  headingSize: "m",
                  id: "categories",
                  name: "categories",
                  items: [
                    {
                      text: "Alpha",
                      value: "alpha",
                    },
                    {
                      text: "Beta",
                      value: "beta",
                    },
                    {
                      text: "Gamma",
                      value: "gamma",
                    },
                  ],
                },
              })}
              ${renderInlineString(Textarea, {
                params: {
                  label: "Enter your feedback",
                  headingLevel: 3,
                  headingSize: "m",
                  id: "feedback",
                  name: "feedback",
                },
              })}
              <div class="tna-button-group">
                <button type="button" class="tna-button">
                  Submit
                </button>
                <a href="#" class="tna-button tna-button--plain">
                  Skip
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
    ${renderInlineString(Footer, {
      params: {
        defaultContent: true,
      },
    })}
  </div>
</div>`;
};

export const System = Template.bind({});
System.parameters = {
  chromatic: { disableSnapshot: true },
};
System.args = {
  theme: "system",
  accent: "pink",
  direction: "ltr",
};

export const Light = Template.bind({});
Light.args = {
  theme: "light",
  accent: "pink",
  direction: "ltr",
};

export const Dark = Template.bind({});
Dark.args = {
  theme: "dark",
  accent: "pink",
  direction: "ltr",
};
