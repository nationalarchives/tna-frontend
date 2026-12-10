import componentMeta, {
  HighlightSectionsInvalid as highlightSectionsInvalidStory,
  MissingModule as missingModuleStory,
} from "../../src/nationalarchives/components/sidebar/sidebar.stories.js";

export default {
  ...componentMeta,
  title: "Tests/Interactions/Sidebar",
  excludeStories: [],
  tags: ["!dev", "play-fn"],
};

export const HighlightSectionsInvalid = highlightSectionsInvalidStory;
export const MissingModule = missingModuleStory;
