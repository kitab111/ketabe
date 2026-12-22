import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const htmlDirectory = path.resolve(currentDirectory, 'html');

export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  root: htmlDirectory,
  envDir: currentDirectory,
  server: {
    port: 5173,
    fs: {
      allow: [currentDirectory]
    }
  },
  resolve: {
    alias: {
      '@css': path.resolve(currentDirectory, 'css'),
      '@types-app': path.resolve(currentDirectory, 'types'),
      '@components': path.resolve(currentDirectory, 'components'),
      '@app': path.resolve(currentDirectory, 'ts')
    }
  },
  build: {
    outDir: path.resolve(currentDirectory, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(htmlDirectory, 'index.html'),
        cart: path.resolve(htmlDirectory, 'cart.html'),
        admin: path.resolve(htmlDirectory, 'admin.html')
      }
    }
  }
});
