import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Builds the package that products install: dist/index.js and dist/styles.css. Run with "npm run build:lib".
// React is not bundled: the product brings its own. The styles stay readable, with the token descriptions as comments.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssMinify: false,
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'styles',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
});
