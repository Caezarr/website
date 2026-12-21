import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  staticDirs: [{ from: "../../../public", to: "/" }],
  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-mcp",
  ],
  framework: "@storybook/react-vite",
  viteFinal: async (viteConfig) => ({
    ...viteConfig,
    // Storybook's staticDirs owns the copy of /public. Leaving Vite's publicDir
    // on makes both race to create the same folders (EEXIST on Vercel builds).
    publicDir: false,
  }),
};
export default config;
