import { defineConfig } from 'vite';import { defineConfig } from 'vite'; 
import react from '@vitejs/plugin-react'; export default defineConfig({ 
import react from '@vitejs/plugin-react';  plugins: [react()], server: {
    proxy: { export default defineConfig({ '/api': {
  plugins: [react()], target: 'http://127.0.0.1:8000', changeOrigin: 
true, rewrite:
  base: '/almoxarifado/', (path) => path.replace(/^\/api/, ''), server: 
  { },
    proxy: { },
      '/almoxarifado/api': { }, });
        target: 'http://127.0.0.1:8000', changeOrigin: true, rewrite: 
        (path) => path.replace(/^\/almoxarifado\/api/, ''),
      },
    },
  },
});
