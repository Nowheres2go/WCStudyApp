import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages: change to '/' if repo is username.github.io, or '/repo-name/' for project pages
const base = process.env.VITE_BASE || '/';

export default defineConfig({
  plugins: [react()],
  base: base,
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  server: {
    port: 5173,
  }
})
