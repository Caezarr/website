import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
  stories: [
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    // WonkaChat product kit and product patterns render from this repo, so every
    // preview shows the code in the branch (not a separately deployed Storybook).
    "../apps/wonkachat-lab/src/product/stories/*.stories.tsx",
  ],
  staticDirs: [{ from: "../public", to: "/" }],
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
  ],
  framework: {
    name: "@storybook/nextjs-vite",
    options: {},
  },
  docs: {
    autodocs: "tag",
  },
  viteFinal: async (viteConfig) => ({
    ...viteConfig,
    // Storybook's staticDirs owns this copy. Leaving Vite's publicDir enabled
    // makes both processes race to create the same nested directories.
    publicDir: false,
  }),
};

export default config;
