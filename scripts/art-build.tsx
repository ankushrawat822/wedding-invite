/**
 * Pre-renders the filter-heavy art pieces to WebP (docs/10-vector-art.md).
 *   React piece → static SVG → svgo → resvg (width from assets.ts) → sharp WebP → public/art/<file>
 * Usage: npm run art:build [-- lotus-row]   (optional name filter)
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import { Resvg } from '@resvg/resvg-js'
import sharp from 'sharp'
import { optimize } from 'svgo'
import { rasterPieces } from '../src/art/registry'
import { resolveArt } from '../src/content/assets'

const root = process.cwd()
const outDir = join(root, 'public', 'art')
const cacheDir = join(root, '.cache', 'art')
const manifestPath = join(root, 'src', 'art', 'built.json')
mkdirSync(outDir, { recursive: true })
mkdirSync(cacheDir, { recursive: true })

const filter = process.argv[2]
const prev: { files: string[]; bytes?: Record<string, number> } = existsSync(manifestPath)
  ? JSON.parse(readFileSync(manifestPath, 'utf8'))
  : { files: [] }
const files = new Set(prev.files)
const bytes: Record<string, number> = { ...(prev.bytes ?? {}) }

for (const piece of rasterPieces) {
  const { entry } = resolveArt(piece.key)
  if (filter && !entry.file.includes(filter)) continue
  const t0 = Date.now()
  const raw = renderToStaticMarkup(createElement(piece.Component))
  const svg = optimize(raw, {
    multipass: true,
    plugins: [
      {
        name: 'preset-default',
        params: {
          overrides: {
            cleanupIds: false, // filter/gradient ids are referenced by url(#…)
            removeViewBox: false,
            removeUselessDefs: false,
          },
        },
      },
    ],
  }).data
  writeFileSync(join(cacheDir, entry.file.replace(/\.webp$/, '.svg')), svg)

  const png = new Resvg(svg, {
    fitTo: { mode: 'width', value: entry.size[0] },
    font: { loadSystemFonts: false },
  })
    .render()
    .asPng()
  const target = join(outDir, entry.file)
  await sharp(png).webp({ quality: 86, effort: 6, alphaQuality: 92 }).toFile(target)
  const kb = statSync(target).size
  files.add(entry.file)
  bytes[entry.file] = kb
  console.log(
    `✓ ${entry.file}  ${entry.size.join('×')}  ${(kb / 1024).toFixed(0)}KB  svg ${(svg.length / 1024).toFixed(0)}KB  ${Date.now() - t0}ms`,
  )
  if (kb > 450 * 1024) console.warn(`  ⚠ ${entry.file} is over 450KB`)
}

writeFileSync(manifestPath, JSON.stringify({ files: [...files].sort(), bytes }, null, 2) + '\n')
