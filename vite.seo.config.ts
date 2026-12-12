import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

/**
 * Bundles the route metadata for the static generator. The client build uses
 * `vite.config.ts`; this one runs after it and only needs the content modules.
 */
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    ssr: 'src/seo/routes.ts',
    outDir: '.seo',
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: {
      output: { entryFileNames: 'routes.mjs' },
    },
  },
})
