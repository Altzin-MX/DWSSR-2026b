
import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  root: 'src',

  plugins: [tailwindcss()],

  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    cors: {
      origin: true,
    },
  },

  build: {
    outDir: '../dist',
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'src/main.js'),
      },
    },
  },

  publicDir: false,
});
