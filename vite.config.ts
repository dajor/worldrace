import versionData from './src/data/version.json';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    {
      name: 'app-version-html',
      transformIndexHtml(html: string) {
        return html.replaceAll('__APP_VERSION__', versionData.version);
      },
    },
  ],
  base: './',
  server: {
    port: 5173,
    strictPort: true,
    host: '127.0.0.1',
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8788',
        changeOrigin: true,
      },
    },
  },
  preview: {
    port: 4173,
    strictPort: true,
    host: '127.0.0.1',
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 5000,
    sourcemap: false,
  },
});
