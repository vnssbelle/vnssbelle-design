import { defineConfig } from '@playwright/test'

// Tests run against the production build, so run `npm run build` first.
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: 4,
  use: { baseURL: 'http://localhost:4173' },
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: false,
  },
})
