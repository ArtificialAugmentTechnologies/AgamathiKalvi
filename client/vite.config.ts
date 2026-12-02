import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// Proxy to the API on the PORT from the shared root .env; API_URL overrides it.
const rootEnv = loadEnv('development', fileURLToPath(new URL('..', import.meta.url)), '');
const api = process.env.API_URL ?? rootEnv.API_URL ?? `http://localhost:${rootEnv.PORT || 4000}`;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Read VITE_* variables from the shared .env at the repo root.
  envDir: '..',
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': api,
      '/uploads': api,
    },
  },
});
