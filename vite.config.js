import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { build as esbuild } from 'esbuild';

const __dirname = dirname(fileURLToPath(import.meta.url));

function bundleExtensionScripts() {
  return {
    name: 'bundle-extension-scripts',
    async closeBundle() {
      await esbuild({
        entryPoints: [resolve(__dirname, 'src/content/index.js')],
        bundle: true,
        outfile: resolve(__dirname, 'dist/content.js'),
        format: 'iife',
        target: 'chrome110',
        minify: true,
      });

      await esbuild({
        entryPoints: [resolve(__dirname, 'src/background/index.js')],
        bundle: true,
        outfile: resolve(__dirname, 'dist/background.js'),
        format: 'esm',
        target: 'chrome110',
        minify: true,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), bundleExtensionScripts()],
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'index.html'),
        options: resolve(__dirname, 'options.html'),
      },
    },
    target: 'esnext',
    cssCodeSplit: false,
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  define: {
    'process.env': {},
  },
});
