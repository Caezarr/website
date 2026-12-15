import config from "../.storybook/main";

// Same stories as the main Storybook, with refs disabled for isolated test runs.
export default {
  ...config,
  stories: [
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../apps/wonkachat-lab/src/product/stories/*.stories.tsx",
  ],
  staticDirs: [{ from: "../public", to: "/" }],
  refs: {},
};
