import componentMeta, {
  LegacyMediaQueryListener as legacyMediaQueryListenerStory,
} from "../../src/nationalarchives/components/header/header.stories.js";

export default {
  ...componentMeta,
  title: "Tests/Interactions/Header",
  excludeStories: [],
  tags: ["!dev", "play-fn"],
};

export const LegacyMediaQueryListener = legacyMediaQueryListenerStory;
