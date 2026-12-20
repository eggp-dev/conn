import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  // Recreate native ports together with the common app during development.
  plugins: [svelte({ compilerOptions: { hmr: false } })],
  clearScreen: false,
  server: { watch: { ignored: ['**/target/**'] }, port: 1420, strictPort: true, host: false },
  envPrefix: ['VITE_', 'TAURI_ENV_'],
  // Keep Safari 13 lowering, but avoid esbuild's syntax minifier dropping the
  // local enum binding in xterm's DECRQM handler (CSI $ p).
  esbuild: { minifySyntax: false },
  build: { target: 'safari13', minify: !process.env.TAURI_ENV_DEBUG ? 'esbuild' : false, sourcemap: !!process.env.TAURI_ENV_DEBUG },
});
