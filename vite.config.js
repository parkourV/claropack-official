import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Allow the browser to reuse the framework bundle when the guide library changes.
  build: { rollupOptions: { output: { manualChunks(id) {
    if (/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom|@remix-run)\//.test(id)) return 'react-core'
  } } } },
  server: {
    host: '127.0.0.1'
  }
});
