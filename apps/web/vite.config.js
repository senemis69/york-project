import path from 'node:path';
import react from '@vitejs/plugin-react';
import { createLogger, defineConfig } from 'vite';
import inlineEditPlugin from './plugins/visual-editor/vite-plugin-react-inline-editor.js';
import editModeDevPlugin from './plugins/visual-editor/vite-plugin-edit-mode.js';
import selectionModePlugin from './plugins/selection-mode/vite-plugin-selection-mode.js';
import iframeRouteRestorationPlugin from './plugins/vite-plugin-iframe-route-restoration.js';
import pocketbaseAuthPlugin from './plugins/vite-plugin-pocketbase-auth.js';
import { readFileSync } from 'node:fs';

/* ================= BASE CONFIG ================= */

const baseConfig = defineConfig({
  server: {
    port: 5173
  },
  build: {
    minify: "esbuild"
  }
});

/* ================= DEPENDENCIES ================= */

const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'));
const allDeps = Object.keys(pkg.dependencies || {});
const isDev = process.env.NODE_ENV !== 'production';

/* ================= LOGGER FIX ================= */

console.warn = () => {};

const logger = createLogger();
const loggerError = logger.error;

logger.error = (msg, options) => {
  if (options?.error?.toString().includes('CssSyntaxError')) return;
  loggerError(msg, options);
};

/* ================= FINAL CONFIG ================= */

export default defineConfig({
  ...baseConfig,

  // ✅ FIX: biar asset gak 404 di production
  base: '/',

  optimizeDeps: {
    include: allDeps,
  },

  customLogger: logger,

  plugins: [
    ...(isDev ? [
      inlineEditPlugin(),
      editModeDevPlugin(),
      selectionModePlugin(),
      iframeRouteRestorationPlugin(),
      pocketbaseAuthPlugin()
    ] : []),

    react(),

    // ❗ FIX PENTING: inject script cuma di DEV, bukan production
    ...(isDev ? [
      {
        name: 'add-transform-index-html',
        transformIndexHtml(html) {
          return {
            html,
            tags: [
              {
                tag: 'script',
                attrs: { type: 'module' },
                children: `console.log("DEV MODE ACTIVE");`,
                injectTo: 'head'
              }
            ]
          };
        }
      }
    ] : [])
  ],

  server: {
    ...baseConfig.server,
    port: 3000,
    cors: true,
    headers: {
      'Cross-Origin-Embedder-Policy': 'credentialless',
    },
    allowedHosts: true,
  },

  resolve: {
    extensions: ['.jsx', '.js', '.tsx', '.ts', '.json'],
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  build: {
    ...baseConfig.build,

    // ✅ output jelas
    outDir: 'dist',

    // ✅ auto bersihin sebelum build
    emptyOutDir: true,

    rollupOptions: {
      external: [
        '@babel/parser',
        '@babel/traverse',
        '@babel/generator',
        '@babel/types'
      ]
    }
  }
});