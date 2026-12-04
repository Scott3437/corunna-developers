// Fills each built Rallyreign page with its prerendered HTML, so the app stores (and anyone without JavaScript)
// get the full text on a fresh visit. Runs after `vite build` and the SSR build of src/rallyreign/server.tsx.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { render } = await import(pathToFileURL(resolve('dist-ssr/server.js')).href)

const pages = {
  'rallyreign/index.html': 'home',
  'rallyreign/support.html': 'support',
  'rallyreign/privacy.html': 'privacy',
  'rallyreign/terms.html': 'terms',
  'rallyreign/delete-account.html': 'delete-account',
}

for (const [file, page] of Object.entries(pages)) {
  const path = resolve('dist', file)
  const html = readFileSync(path, 'utf8')
  if (!html.includes('<!--page-->')) throw new Error(`${file} has no <!--page--> placeholder`)
  writeFileSync(path, html.replace('<!--page-->', render(page)))
  console.log(`prerendered ${file}`)
}

rmSync('dist-ssr', { recursive: true, force: true })
