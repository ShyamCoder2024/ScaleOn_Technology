import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { vitePrerenderPlugin } from 'vite-prerender-plugin'
import { assertPrerenderedHtml } from './scripts/verify-prerender.mjs'
import { seoFiles } from './src/lib/seo.js'

// sitemap.xml, llms.txt, llms-full.txt and index.md are written from the same
// content as the page (src/lib/seo.js), so they are always up to date.
function emitSeoFiles() {
  return {
    name: 'emit-seo-files',
    apply: 'build',
    generateBundle() {
      for (const [fileName, source] of Object.entries(seoFiles())) {
        this.emitFile({ type: 'asset', fileName, source })
      }
    },
  }
}

function verifyPrerenderedHomepage() {
  return {
    name: 'verify-prerendered-homepage',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const homepage = bundle['index.html']

      if (!homepage || homepage.type !== 'asset' || typeof homepage.source !== 'string') {
        this.error('Pre-render verification failed: the production build has no index.html asset.')
      }

      assertPrerenderedHtml(homepage.source, 'the production index.html asset')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    vitePrerenderPlugin({
      renderTarget: '#root',
    }),
    verifyPrerenderedHomepage(),
    emitSeoFiles(),
  ],
  build: {
    // Three.js is an intentionally large standalone chunk. It loads only when
    // the contact section's 3D logo approaches the viewport.
    chunkSizeWarningLimit: 600,
  },
  server: {
    open: false,
  },
})
