import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'list',
  timeout: 15_000,
  expect: { timeout: 3_000 },
  use: { baseURL: 'http://localhost:3100', actionTimeout: 3_000 },
  webServer: {
    command: 'npm run build && npx wrangler dev --port 3100',
    url: 'http://localhost:3100',
    timeout: 180_000,
    reuseExistingServer: true,
  },
});
