import type { StorybookConfig } from '@storybook/react-vite'

export default {
  stories: ['../app/components/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    // The site's own config includes React Router's plugin, which expects a whole app.
    options: { builder: { viteConfigPath: '.storybook/vite.config.ts' } },
  },
  core: { disableTelemetry: true },
} satisfies StorybookConfig
