import componentMeta, {
  CharacterCountWithUnsupportedType as unsupportedCountTypeStory,
} from "../../src/nationalarchives/components/textarea/textarea.stories.js";

export default {
  ...componentMeta,
  title: "Tests/Interactions/Textarea",
  excludeStories: [],
  tags: ["!dev", "play-fn"],
};

export const CharacterCountWithUnsupportedType = unsupportedCountTypeStory;
