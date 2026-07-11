import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-mcp"
  ],
  "framework": "@storybook/react-vite",
  // The shared vite.config.ts is in library mode (build.lib). Strip that for
  // Storybook so it bundles a normal preview app instead of a library.
  async viteFinal(config) {
    if (config.build?.lib) {
      config.build = { ...config.build, lib: undefined, rollupOptions: undefined };
    }
    return config;
  }
};
export default config;