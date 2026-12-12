import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';

const musicAvailable = existsSync('public/assets/audio/anniversary-music.mp3');

// Base path is configurable for GitHub Pages:
//  - local dev/preview: defaults to '/'
//  - GitHub Actions:    VITE_BASE=/<repository-name>/ is set by the workflow
//  - manual build:      VITE_BASE=/my-repo/ npm run build
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
  define: {
    __MUSIC_AVAILABLE__: musicAvailable,
  },
});
