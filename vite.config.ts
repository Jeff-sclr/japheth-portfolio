import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite settings. The "base" line is needed for GitHub Pages later:
// it must match your repository name.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/japheth-portfolio/',
});