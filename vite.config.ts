import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Listen on all interfaces so a phone on the same Wi-Fi can open the dev server.
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
  test: { include: ['src/**/*.test.ts'], environment: 'node' },
})
