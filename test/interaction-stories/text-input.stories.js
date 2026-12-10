import componentMeta, {
  NonPasswordModule as nonPasswordModuleStory,
} from "../../src/nationalarchives/components/text-input/text-input.stories.js";

export default {
  ...componentMeta,
  title: "Tests/Interactions/Text input",
  excludeStories: [],
  tags: ["!dev", "play-fn"],
};

export const NonPasswordModule = nonPasswordModuleStory;
