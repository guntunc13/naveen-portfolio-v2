import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `VITE_BASE` controls the public path.
//  - Vercel / Netlify / custom domain: "/" (default)
//  - GitHub Pages project site:        "/<repo-name>/"  (set in .env.gh-pages or the workflow)
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    base: env.VITE_BASE || '/',
    plugins: [react(), tailwindcss()],
    build: {
      target: 'es2020',
      // Three.js is only pulled in by the lazily-loaded hero scene, so it gets
      // its own async chunk automatically and never blocks first paint.
      chunkSizeWarningLimit: 1200,
    },
  }
})
