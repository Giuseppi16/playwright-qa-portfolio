import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // A stray test.only fails CI instead of silently skipping the rest.
  forbidOnly: !!process.env.CI,
  // One retry on CI only. Retries can hide flaky tests, so check what gets retried.
  retries: process.env.CI ? 1 : 0,
  // On CI the github reporter flags tests that only passed on retry (flaky).
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
