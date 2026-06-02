/** @type { import('@storybook/html-vite').StorybookConfig } */
const config = {
  stories: [
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    "@storybook/addon-essentials",
    "@storybook/addon-a11y",
    "@storybook/addon-themes",
  ],
  framework: {
    name: "@storybook/html-vite",
    options: {},
  },
  // Serve the design system's brand assets (logo, etc.) from the
  // installed package at /assets so stories can reference them.
  staticDirs: [
    {
      from: "../node_modules/join-the-movement-design-system/src/assets",
      to: "/assets",
    },
  ],
  docs: {},
};

export default config;
