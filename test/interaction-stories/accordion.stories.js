import componentMeta, {
  Test as interactionTestStory,
  MissingModule as missingModuleStory,
} from "../../src/nationalarchives/components/accordion/accordion.stories.js";

export default {
  ...componentMeta,
  title: "Tests/Interactions/Accordion",
  excludeStories: [],
  tags: ["!dev", "play-fn"],
};

export const MissingModule = missingModuleStory;
export const Test = interactionTestStory;
