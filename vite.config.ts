import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const page = (path: string) => resolve(import.meta.dirname, path)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Absolute asset paths, so pages in subfolders (like /rallyreign/privacy) load them from any URL
  base: '/',
  build: {
    rollupOptions: {
      // The home page, plus Rallyreign's pages for the app stores. Each is built to its own HTML file, so
      // /rallyreign/privacy is served by rallyreign/privacy.html (see scripts/prerender.mjs).
      input: {
        main: page('index.html'),
        rallyreign: page('rallyreign/index.html'),
        'rallyreign-support': page('rallyreign/support.html'),
        'rallyreign-privacy': page('rallyreign/privacy.html'),
        'rallyreign-terms': page('rallyreign/terms.html'),
        'rallyreign-delete-account': page('rallyreign/delete-account.html'),
      },
    },
  },
})
