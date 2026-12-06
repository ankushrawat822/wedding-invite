import { defineConfig } from '@playwright/test'

// QA runs on its own port (5183, IPv4 loopback) so another project's dev server on 5173 can never be hit by mistake.
export default defineConfig({
  testDir: 'qa',
  outputDir: 'qa/.results',
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:5183',
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5183 --strictPort',
    url: 'http://127.0.0.1:5183',
    reuseExistingServer: true,
    timeout: 60_000,
  },
})
