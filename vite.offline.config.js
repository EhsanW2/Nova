import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Dedicated offline file:// build configuration.
 * Compiles the entire React application into a single classic IIFE script
 * and a single CSS file (no ES modules, no code splitting, no external chunks).
 */
export default defineConfig({
  base: './',
  plugins: [react()],
  define: {
    'import.meta.env.VITE_OFFLINE_BUILD': JSON.stringify('true'),
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  publicDir: false,
  build: {
    outDir: 'offline-build-tmp',
    emptyOutDir: true,
    sourcemap: false,
    cssCodeSplit: false,
    assetsInlineLimit: 0,
    lib: {
      entry: 'src/main.jsx',
      name: 'NovaBeautyApp',
      formats: ['iife'],
      fileName: () => 'nova-beauty-offline.js',
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
        entryFileNames: 'nova-beauty-offline.js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'nova-beauty-offline.css';
          }
          return 'assets/[name][extname]';
        },
      },
    },
  },
});
