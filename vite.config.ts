import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { wedding } from './src/content/wedding'

/** Fills %OG_TITLE% / %OG_DESCRIPTION% / %SITE_URL% in index.html from wedding.ts + VITE_SITE_URL (absolute URLs for link previews). */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function ogMeta(): Plugin {
  let siteUrl = ''
  return {
    name: 'og-meta',
    configResolved(cfg) {
      siteUrl = (loadEnv(cfg.mode, cfg.root, 'VITE_').VITE_SITE_URL ?? '').replace(/\/+$/, '')
      if (cfg.command === 'build' && !siteUrl)
        console.warn(
          '\n[og-meta] VITE_SITE_URL is empty: og:image / og:url will be relative and link previews (WhatsApp, etc.) may not show the image. Set VITE_SITE_URL to your https URL.\n',
        )
    },
    transformIndexHtml(html) {
      const description = `${wedding.couple.shortTitle} · ${wedding.scroll.dateLong} · ${wedding.scroll.venueShort}. You are warmly invited.`
      return html
        .replaceAll('%OG_TITLE%', esc(wedding.documentTitle))
        .replaceAll('%OG_DESCRIPTION%', esc(description))
        .replaceAll('%SITE_URL%', siteUrl)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), ogMeta()],
  // Listen on all interfaces so a phone on the same Wi-Fi can open the dev server.
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
  test: { include: ['src/**/*.test.ts'], environment: 'node' },
})
