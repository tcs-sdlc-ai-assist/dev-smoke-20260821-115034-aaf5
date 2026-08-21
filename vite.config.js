import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/** Defines Vite settings for the static React single-page application. */
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './tests/setup.js',
    globals: true,
  },
});
