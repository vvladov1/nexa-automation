import { defineConfig, devices } from '@playwright/test';

/**
 * NexaCart automation config.
 * - Chromium only [DEC D-16; CLAUDE.md 3.8].
 * - Base URL https://nexacart.automationaid.eu/ [DEC D-16].
 * - No timeouts beyond Playwright defaults [CLAUDE.md section 6].
 * - Run output and evidence go to automation/results/ [CLAUDE.md section 6].
 * - fullyParallel is not enabled: specs may later include signed-in work on the
 *   shared trainee account [automation-engineer check 8]. Each test still gets a
 *   fresh browser context (Playwright default), so every test starts as a guest.
 */
export default defineConfig({
  testDir: './tests',
  outputDir: './results/test-output',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: './results/html-report', open: 'never' }],
    ['json', { outputFile: './results/results.json' }],
  ],
  use: {
    baseURL: 'https://nexacart.automationaid.eu/',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
