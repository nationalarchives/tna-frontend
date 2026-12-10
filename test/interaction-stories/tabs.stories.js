import componentMeta, {
  Test as interactionTestStory,
} from "../../src/nationalarchives/components/tabs/tabs.stories.js";

export default {
  ...componentMeta,
  title: "Tests/Interactions/Tabs",
  excludeStories: [],
  tags: ["!dev", "play-fn"],
};

export const Test = interactionTestStory;
