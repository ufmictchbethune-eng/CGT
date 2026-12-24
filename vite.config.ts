import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { textContentPlugin } from './tools/text-plugin.mjs';

export default defineConfig({
  base: '/CGT/',
  plugins: [textContentPlugin(), react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets'
  },
});
