import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default defineConfig({
  plugins: [react()],
  base: '/almoxarifado/',

  css: {
    postcss: {
      plugins: [
        tailwindcss(),
        autoprefixer(),
      ],
    },
  },

  server: {
    proxy: {
      '/almoxarifado/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: (path) =>
          path.replace(/^\/almoxarifado\/api/, ''),
      },
    },
  },
});