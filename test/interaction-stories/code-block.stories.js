import componentMeta, {
  CopyFailure as copyFailureStory,
} from "../../src/nationalarchives/components/code-block/code-block.stories.js";

export default {
  ...componentMeta,
  title: "Tests/Interactions/Code block",
  excludeStories: [],
  tags: ["!dev", "play-fn"],
};

export const CopyFailure = copyFailureStory;
