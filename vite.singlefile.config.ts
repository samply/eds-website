import { defineConfig } from 'vite'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Standalone build: the whole site (JS, CSS, fonts, favicon) inlined into one
// HTML file that works when opened from disk. The regular site is built by
// React Router from vite.config.ts.
export default defineConfig({
  // The favicon is imported by src/singlefile.tsx and inlined, not copied.
  publicDir: false,
  plugins: [
    tailwindcss(),
    babel({ include: /\/src\/.*\.tsx?$/, plugins: ['babel-plugin-react-compiler'] }),
    viteSingleFile(),
  ],
  build: {
    outDir: 'build/singlefile',
    emptyOutDir: true,
    rollupOptions: { input: 'singlefile.html' },
  },
})
