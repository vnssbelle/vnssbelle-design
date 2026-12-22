import { defineConfig } from '@playwright/test'

// Tests run against the production build, so run `npm run build:all` first.
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: 4,
  use: { baseURL: 'http://localhost:4173' },
  webServer: [
    {
      command: 'npm run preview -- --port 4173 --strictPort',
      url: 'http://localhost:4173',
      reuseExistingServer: false,
    },
    {
      // Vite allows one preview per project unless told otherwise.
      command:
        'npx vite preview --config .storybook/vite.config.ts --outDir storybook-static --port 6007 --strictPort --bypass-lock',
      url: 'http://localhost:6007/iframe.html',
      reuseExistingServer: false,
    },
  ],
})
