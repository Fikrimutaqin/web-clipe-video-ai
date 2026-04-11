import path from 'path';

/** @type { import('@storybook/nextjs-vite').StorybookConfig } */
const config = {
  "stories": [
    "../components/ui/stories/*.stories.tsx"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-onboarding"
  ],
  "framework": "@storybook/nextjs-vite",
  viteFinal: async (config: { resolve: { alias?: any; }; }) => {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(process.cwd(), '.'),
    };
    return config;
  },
};
export default config;