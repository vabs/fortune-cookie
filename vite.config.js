import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // GitHub Pages serves the site from this path.
  base: '/fortune-cookie/',
  plugins: [react()],
  server: { port: 3000 },
  // The deploy script publishes this folder.
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    // Testing Library cleans up between tests through a global afterEach.
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
