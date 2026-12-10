import componentMeta, {
  LegacyMediaQueryListener as legacyMediaQueryListenerStory,
} from "../../src/nationalarchives/components/global-header/global-header.stories.js";

export default {
  ...componentMeta,
  title: "Tests/Interactions/Global header",
  excludeStories: [],
  tags: ["!dev", "play-fn"],
};

export const LegacyMediaQueryListener = legacyMediaQueryListenerStory;
