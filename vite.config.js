import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'assets/dist',
    emptyOutDir: true,
    rollupOptions: {
      input: 'src/main.jsx',
      output: {
        entryFileNames: 'menu.js',
        assetFileNames: 'menu.[ext]',
        chunkFileNames: 'menu-[name].js',
      },
    },
  },
});
