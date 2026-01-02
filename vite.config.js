import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/robot-vc-page/' : '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    minify: true,
  },
  publicDir: 'assets',
});

